# Computer vision and document processing

Apply the [ML workflow](ml.md#choose-and-verify). Inspect representative
inputs, the required output and the target device. The examples below reflect
December 2026 releases. Verify the exact checkpoint, class map, preprocessing,
license and runtime before use.

## Cameras and inspection

1. **Choose the signal.** For fixed lighting and simple geometry, try
   [OpenCV](https://github.com/opencv/opencv/blob/4.x/samples/cpp/segment_objects.cpp)
   masks, contours or background subtraction. Motion alone cannot distinguish
   a person from a cart. Use detection for boxes, segmentation for outlines
   and tracking only when continuity across frames matters.
2. **Detect.** For supported classes such as people, try a small pretrained
   [LibreYOLO26](https://www.libreyolo.com/research/libreyolo26) checkpoint
   without custom training. Compare [RF-DETR](https://github.com/roboflow/rf-detr)
   or an existing RT-DETR on the same footage if recall or latency falls short.
   RF-DETR licensing varies by variant. Check small, distant and occluded objects.
3. **Handle missing classes.** Generic person detection cannot verify helmets,
   defects or plate text. With no labels, test a compatible specialist or
   [Grounding DINO](https://github.com/IDEA-Research/GroundingDINO) with
   explicit prompts on reviewed frames. For repeatable defects with known-good
   images, consider [PatchCore](https://github.com/open-edge-platform/anomalib/blob/main/src/anomalib/models/image/patchcore/README.md).
   Without credible coverage, flag for inspection. For plates, localize, crop
   and recognize text separately. Measure exact full-plate matches.
4. **Track and count.** Start with [ByteTrack](https://github.com/FoundationVision/ByteTrack)
   for an inexpensive association step. Preserve low-score boxes for its second
   pass. Compare [BoT-SORT or McByte](https://github.com/roboflow/trackers)
   for moving cameras or difficult overlaps if compute allows. McByte scored
   higher than ByteTrack on Roboflow's four HOTA benchmarks but adds mask
   propagation. Verify the gain on your counting task. Use per-camera
   state and directional line crossings with a dead band. Expire stale tracks
   on disconnect. Track IDs are temporary and cannot identify unique people.
5. **Replay.** Hold out entire clips or cameras. Include night, crowding,
   reversals, dropped frames and reconnects. Check event misses, double counts
   and count error per interval. Add per-class precision/recall for boxes and
   IDF1 or HOTA for tracks when annotations exist.

Size the full pipeline. Fifty cameras at 25 FPS supply 1,250 frames/s.
Measure decode, resize, inference, tracking, queues and event delivery together
at target resolution and concurrency. Report processed FPS per stream, dropped
frames, p95 event delay, memory and cost. If sampling, retest fast crossings
and track expiry at the actual cadence. Detector-only FPS cannot prove capacity.

## Documents

Extract usable native text first. For scans, test local
[PP-OCRv6](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/OCR.html)
on the target script. Its `uz` option still needs checks on apostrophes, digits
and mixed scripts. Evaluate Cyrillic separately. Use
[Docling](https://github.com/docling-project/docling) to assemble structured
documents. For difficult layouts or tables, compare
[PaddleOCR-VL-1.8](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)
on failed pages. Measure character error, exact critical fields, pages/s and
cost per accepted page including corrections. For on-premises use, verify
offline operation, caches, logs and outbound traffic.

## Masks and physical measurements

For prompted masks on images or video, compare existing SAM 2 with
[SAM 3.1](https://github.com/facebookresearch/sam3) when text concepts or
tracking many objects matter. With annotated masks, consider U-Net for fields
or [nnU-Net](https://github.com/MIC-DKFZ/nnUNet) for medical volumes. Split by
patient or geographic region. Check Dice/IoU, boundary errors and physical
scale from image spacing or georeferencing. Require domain validation and
expert review before clinical use.

## Face verification

For authorized use, separate 1:1 verification, 1:N identification and
[presentation attack detection](https://pages.nist.gov/800-63-4/sp800-63a.html).
Check applicable consent and retention requirements. Protect templates and
offer manual recovery. [InsightFace](https://github.com/deepinsight/insightface)
code and distributed weights have different terms. Verify rights before
using an ArcFace-based checkpoint. Embedding size alone guarantees neither
matching speed nor spoof resistance. Measure false matches and false rejects
at the chosen threshold across devices and relevant groups. Test replay and
print attacks separately, and benchmark search at the actual gallery size.
