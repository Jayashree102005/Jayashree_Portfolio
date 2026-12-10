import numpy as np
from PIL import Image
from scipy import ndimage


def remove_white_bg(pil_img, threshold=242, feather=1.3):
    rgb = np.array(pil_img.convert("RGB"), dtype=np.float32)
    h, w, _ = rgb.shape
    is_white = (rgb[:, :, 0] > threshold) & (rgb[:, :, 1] > threshold) & (rgb[:, :, 2] > threshold)
    labeled, _ = ndimage.label(is_white)
    border_labels = set()
    border_labels.update(np.unique(labeled[0, :]))
    border_labels.update(np.unique(labeled[-1, :]))
    border_labels.update(np.unique(labeled[:, 0]))
    border_labels.update(np.unique(labeled[:, -1]))
    border_labels.discard(0)

    bg_mask = np.isin(labeled, list(border_labels))
    alpha = (~bg_mask).astype(np.float32)
    if feather > 0:
        dist = ndimage.distance_transform_edt(~bg_mask)
        alpha = np.clip(dist / feather, 0.0, 1.0)

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = rgb.astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA")


def warp_rgba(arr, dx, dy):
    h, w, c = arr.shape
    yy, xx = np.meshgrid(np.arange(h, dtype=np.float32), np.arange(w, dtype=np.float32), indexing="ij")
    src_y = np.clip(yy - dy, 0, h - 1)
    src_x = np.clip(xx - dx, 0, w - 1)
    out = np.zeros_like(arr)
    for ch in range(c):
        out[:, :, ch] = ndimage.map_coordinates(arr[:, :, ch], [src_y, src_x], order=1, mode="nearest")
    return out


def create_skills_avatar_animation(
    input_path,
    static_out="public/images/skills.webp",
    anim_out="public/images/skills-anim.webp",
    n_frames=28,
):
    src = Image.open(input_path).convert("RGB").resize((600, 600), Image.LANCZOS)
    rgba_img = remove_white_bg(src, threshold=242, feather=1.3)
    rgba_img.save(static_out, "WEBP", quality=92, method=4)

    arr = np.array(rgba_img, dtype=np.float32)
    h, w, _ = arr.shape
    yy, xx = np.meshgrid(np.arange(h, dtype=np.float32), np.arange(w, dtype=np.float32), indexing="ij")

    px, py = 378.0, 292.0
    hand_weight = np.exp(-(((xx - 432.0) / 52.0) ** 2 + ((yy - 268.0) / 42.0) ** 2))
    hand_weight *= 1.0 / (1.0 + np.exp(-(xx - 382.0) / 8.0))
    sparkle_weight = np.exp(-(((xx - 450.0) / 36.0) ** 2 + ((yy - 205.0) / 44.0) ** 2))
    upper_weight = np.clip((525.0 - yy) / 280.0, 0.0, 1.0)
    hair_weight = np.exp(-(((xx - 190.0) / 55.0) ** 2 + ((yy - 320.0) / 90.0) ** 2))

    frames = []
    for i in range(n_frames):
        t = 2.0 * np.pi * i / n_frames
        gesture_angle = np.deg2rad(-7.5 * np.sin(2.0 * t))
        rx = xx - px
        ry = yy - py
        hdx = (rx * np.cos(gesture_angle) - ry * np.sin(gesture_angle) - rx) * hand_weight
        hdy = (rx * np.sin(gesture_angle) + ry * np.cos(gesture_angle) - ry) * hand_weight

        bdy = -2.4 * np.sin(t) * upper_weight
        bdx = 1.8 * np.sin(t) * upper_weight
        hair_dx = 2.0 * np.sin(t + 0.6) * hair_weight
        sdy = -4.5 * np.sin(2.0 * t) * sparkle_weight
        sdx = 2.0 * np.cos(2.0 * t) * sparkle_weight

        warped = warp_rgba(arr, hdx + bdx + hair_dx + sdx, hdy + bdy + sdy)
        twinkle = 1.0 + 0.28 * np.sin(4.0 * t) * sparkle_weight
        warped[:, :, 0] = np.clip(warped[:, :, 0] * twinkle, 0, 255)
        warped[:, :, 1] = np.clip(warped[:, :, 1] * twinkle, 0, 255)

        frames.append(Image.fromarray(warped.astype(np.uint8), mode="RGBA"))

    frames[0].save(
        anim_out,
        save_all=True,
        append_images=frames[1:],
        duration=58,
        loop=0,
        lossless=False,
        quality=85,
        method=4,
    )


if __name__ == "__main__":
    create_skills_avatar_animation("0a61f2cb.png")
