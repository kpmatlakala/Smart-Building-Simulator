# TDSA simulator handoff 01

[Download the complete ZIP](TDSA_Simulator_Handoff_01.zip) and extract it into a working directory. The included README describes the coordinate frame, checks and review exercise. The archive preserves the original handoff as issued on 23 December 2026.

## Implemented in this package

- `TDSA_Study_01_static.glb` groups the original 787 mesh nodes into 17 material groups. The file is 902,192 bytes and retains 16,484 triangles. Use the original Blender study to edit individual parts.
- `TDSA_spaces.json` supplies 13 proposed room and outdoor reference points. Treat the model and labels as one coordinate frame with +Y up and +Z towards the main entrance.
- `device_review_template.csv` is a blank review worksheet. Keep sensitive site information out of public assets.

## Proposed browser review

Compare the original and static model on desktop and Android. Check the reception label by touch and keyboard, inspect glazing from both sides and test a failed model request. Record device, browser and timings in the viewer PR.

## Unverified

Dimensions remain provisional. Browser performance, placement of equipment and alarm zoning are unverified. Space points are for navigation. The Phase 1 equipment selection criterion in the [roadmap](../../06-ROADMAP.md) remains open. This package makes no application changes.

## Integrity

- Source GLB Git blob on main at `8a94c09f874c0789b0ee1598b7da08e204e54f95` was `fdb06ca1f442e8e2560791618fc3da2063b43de9`.
- ZIP SHA-256 is `6fb70f96f034bf99c69c61867f236e201eaf632ca982fe90ba4ba37b76efd9c9`.
- The embedded README records the original conversion and geometry checks. The embedded JSON contains the static GLB checksum.
