import sys
import numpy as np
from PIL import Image
from scipy import ndimage


def remove_white_bg(pil_img, threshold=242, feather=1.3):
    rgb = np.array(pil_img.convert("RGB"), dtype=np.float32)
    is_white = (rgb[:, :, 0] > threshold) & (rgb[:, :, 1] > threshold) & (rgb[:, :, 2] > threshold)
    labeled, _ = ndimage.label(is_white)
    border_labels = set()
    border_labels.update(np.unique(labeled[0, :]))
    border_labels.update(np.unique(labeled[-1, :]))
    border_labels.update(np.unique(labeled[:, 0]))
    border_labels.update(np.unique(labeled[:, -1]))
    border_labels.discard(0)

    bg_mask = np.isin(labeled, list(border_labels))
    dist = ndimage.distance_transform_edt(~bg_mask)
    alpha = np.clip(dist / feather, 0.0, 1.0)

    h, w, _ = rgb.shape
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = rgb.astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA")


def warp_rgba(arr, dx, dy):
    h, w, c = arr.shape
    yy, xx = np.meshgrid(
        np.arange(h, dtype=np.float32),
        np.arange(w, dtype=np.float32),
        indexing="ij",
    )
    src_y = np.clip(yy - dy, 0, h - 1)
    src_x = np.clip(xx - dx, 0, w - 1)
    out = np.zeros_like(arr)
    for ch in range(c):
        out[:, :, ch] = ndimage.map_coordinates(
            arr[:, :, ch], [src_y, src_x], order=1, mode="nearest"
        )
    return out


def create_contact_loop(
    input_path="contact-avatar.jpg",
    static_out="public/images/contact.webp",
    anim_out="public/images/contact-anim.webp",
    n_frames=28,
):
    src = Image.open(input_path).convert("RGB").resize((600, 600), Image.LANCZOS)
    rgba_img = remove_white_bg(src, threshold=242, feather=1.3)
    rgba_img.save(static_out, "WEBP", quality=92, method=4)

    arr = np.array(rgba_img, dtype=np.float32)
    h, w, _ = arr.shape
    yy, xx = np.meshgrid(
        np.arange(h, dtype=np.float32),
        np.arange(w, dtype=np.float32),
        indexing="ij",
    )

    # Motion masks for waving hand, flying paper plane, held envelope, sparkles, and body sway
    wave_w = np.exp(-(((xx - 420.0) / 48.0) ** 2 + ((yy - 250.0) / 52.0) ** 2))
    plane_w = np.exp(-(((xx - 468.0) / 42.0) ** 2 + ((yy - 145.0) / 38.0) ** 2))
    env_w = np.exp(-(((xx - 315.0) / 42.0) ** 2 + ((yy - 385.0) / 28.0) ** 2))
    spark_w = (
        np.exp(-(((xx - 445.0) / 26.0) ** 2 + ((yy - 115.0) / 26.0) ** 2))
        + np.exp(-(((xx - 452.0) / 24.0) ** 2 + ((yy - 318.0) / 24.0) ** 2))
    )
    body_w = np.clip((525.0 - yy) / 300.0, 0.0, 1.0) * (1.0 - 0.55 * wave_w)

    frames = []
    for i in range(n_frames):
        t = 2.0 * np.pi * i / n_frames

        w_dx = 3.2 * np.sin(2.0 * t) * wave_w
        w_dy = -2.8 * np.abs(np.sin(2.0 * t)) * wave_w

        p_dx = 4.5 * np.sin(t) * plane_w
        p_dy = -3.8 * np.cos(t) * plane_w

        e_dx = 1.6 * np.sin(t + 0.5) * env_w
        e_dy = -2.2 * np.sin(2.0 * t) * env_w

        b_dx = 1.5 * np.sin(t) * body_w
        b_dy = -2.0 * np.sin(t) * body_w

        sp_dx = 1.8 * np.cos(2.0 * t) * spark_w
        sp_dy = -3.6 * np.sin(2.0 * t) * spark_w

        warped = warp_rgba(
            arr,
            w_dx + p_dx + e_dx + b_dx + sp_dx,
            w_dy + p_dy + e_dy + b_dy + sp_dy,
        )
        twinkle = 1.0 + 0.28 * np.sin(4.0 * t) * spark_w
        warped[:, :, 0] = np.clip(warped[:, :, 0] * twinkle, 0, 255)
        warped[:, :, 1] = np.clip(warped[:, :, 1] * twinkle, 0, 255)

        frames.append(Image.fromarray(warped.astype(np.uint8), mode="RGBA"))

    frames[0].save(
        anim_out,
        save_all=True,
        append_images=frames[1:],
        duration=60,
        loop=0,
        lossless=False,
        quality=85,
        method=4,
    )
    print(f"Saved {static_out} and {anim_out}")


if __name__ == "__main__":
    img_in = sys.argv[1] if len(sys.argv) > 1 else "contact-avatar.jpg"
    create_contact_loop(img_in)
