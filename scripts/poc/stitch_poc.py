#!/usr/bin/env python3
"""PoC: stitch multiple shots of a curved food label into one image.

Usage: python stitch_poc.py out.jpg in1.jpg in2.jpg [in3.jpg ...]
Tries OpenCV Stitcher (SCANS then PANORAMA); falls back to horizontal concat.
"""
import sys

import cv2
import numpy as np

MAX_DIM = 2000

STATUS_NAMES = {
    cv2.Stitcher_OK: "OK",
    cv2.Stitcher_ERR_NEED_MORE_IMGS: "ERR_NEED_MORE_IMGS",
    cv2.Stitcher_ERR_HOMOGRAPHY_EST_FAIL: "ERR_HOMOGRAPHY_EST_FAIL",
    cv2.Stitcher_ERR_CAMERA_PARAMS_ADJUST_FAIL: "ERR_CAMERA_PARAMS_ADJUST_FAIL",
}


def load_resized(path: str) -> np.ndarray:
    img = cv2.imread(path)
    if img is None:
        raise SystemExit(f"Cannot read {path}")
    h, w = img.shape[:2]
    scale = MAX_DIM / max(h, w)
    if scale < 1:
        img = cv2.resize(img, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)
    return img


def try_stitch(images, mode, label, conf=0.3):
    # conf 0.3: default 1.0 rejects curved-label shots (ERR_NEED_MORE_IMGS)
    stitcher = cv2.Stitcher.create(mode)
    stitcher.setPanoConfidenceThresh(conf)
    status, pano = stitcher.stitch(images)
    name = STATUS_NAMES.get(status, str(status))
    print(f"[{label}] status = {name}")
    return pano if status == cv2.Stitcher_OK else None


def horizontal_concat(images):
    target_h = min(img.shape[0] for img in images)
    resized = [
        cv2.resize(img, (int(img.shape[1] * target_h / img.shape[0]), target_h))
        for img in images
    ]
    return cv2.hconcat(resized)


def main():
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)

    out_path, in_paths = sys.argv[1], sys.argv[2:]
    images = [load_resized(p) for p in in_paths]
    for p, img in zip(in_paths, images):
        print(f"loaded {p}: {img.shape[1]}x{img.shape[0]}")

    pano = try_stitch(images, cv2.Stitcher_SCANS, "SCANS")
    method = "stitch-scans"
    if pano is None:
        pano = try_stitch(images, cv2.Stitcher_PANORAMA, "PANORAMA")
        method = "stitch-panorama"
    if pano is None:
        print("[fallback] horizontal concat")
        pano = horizontal_concat(images)
        method = "hconcat"

    cv2.imwrite(out_path, pano, [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(f"method = {method}")
    print(f"saved {out_path}: {pano.shape[1]}x{pano.shape[0]}")


if __name__ == "__main__":
    main()
