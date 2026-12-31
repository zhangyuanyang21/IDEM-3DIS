<h1 align="center">Seeing Is Not Believing</h1>

<h3 align="center">Object Permanence for Online Zero-Shot 3D Segmentation in a Changing World</h3>

<div align="center">
  <a href="https://zhangyuanyang21.github.io/IDEM-3DIS/"><img src="https://img.shields.io/badge/Project-Page-07706A" alt="Project Page"></a>
  <a href="https://arxiv.org/abs/2612.47963"><img src="https://img.shields.io/badge/arXiv-2612.47963-B31B1B?logo=arxiv&logoColor=white" alt="Paper · arXiv 2612.47963"></a>
  <a href="#code"><img src="https://img.shields.io/badge/Code-in_preparation-000000?logo=github&logoColor=white" alt="Code · in preparation"></a>
</div>

<p align="center">
  Yuanyang Zhang<sup>1,2</sup>,
  Li Yao<sup>1,†</sup>,
  Xinchao Wang<sup>2</sup><br>
  <sup>1</sup> Southeast University&nbsp;&nbsp; <sup>2</sup> National University of Singapore<br>
  <sub><sup>†</sup> Corresponding author</sub>
</p>

<p align="center">
  <a href="#main-results">Results</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="https://zhangyuanyang21.github.io/IDEM-3DIS/#video">Video</a> ·
  <a href="#code">Code</a> ·
  <a href="#citation">Citation</a>
</p>

**IDEM** builds a 3D instance map online while people move things around. It tests whether an object has really moved before it changes the map, so that a moved object can keep its identity and everything else stays in place.

Both maps below are built from the same video. The **baseline** relocates whatever it recognizes elsewhere. It gives the carried bird house a new identity and never corrects it.

<p align="center">
  <a href="https://zhangyuanyang21.github.io/IDEM-3DIS/">
    <img src="static/img/demo.webp" width="100%" alt="A toy bird house is carried from the dining table to the coffee table. Both maps first take it for a new object. IDEM restores its original identity at frame 210, the baseline keeps a new identity to the end.">
  </a>
  <br>
  <sub>Aria Digital Twin, ground-truth masks · <a href="https://zhangyuanyang21.github.io/IDEM-3DIS/">Interactive demo</a> · <a href="https://zhangyuanyang21.github.io/IDEM-3DIS/#video">Video (97 s)</a></sub>
</p>

## Main results

We test on **60 Aria Digital Twin recordings with 478 moved objects** and on 19 static ScanNet++ scenes, where every relocation is an error. The methods in the chart use zero-shot CropFormer masks.

<p align="center">
  <img src="static/img/results.png" width="100%" alt="IDEM recovers 52.7% of the moved objects, keeps the identity of 19.2% and makes 1.1 false relocations per static scene. The geometry-first hybrid reaches 48.3%, 7.9% and 394.">
</p>

Learned everywhere and the geometry-first hybrid are our own baselines. A dash means not measured or not comparable. Even with IDEM, most moved objects still lose their identity.

<details>
<summary>All methods, with AP50</summary>

| Method | AP50, objects move | Moved objects recovered | Identity kept | AP50, static | False relocations per static scene |
|:--|--:|--:|--:|--:|--:|
| ESAM-E | 0.015 | 7.1% | – | 0.101 | – |
| OnlineAnySeg <sup>a</sup> | 0.040 | 5.8% | – | 0.245 | – |
| Stream3D | 0.046 | 8.9% | – | 0.203 | – |
| IGGT4D tracking | 0.101 | 39.7% | 5.9% | 0.095 | 1,023 |
| SAM 2 tracking | 0.115 | 42.1% | 7.1% | 0.102 | 507 |
| DualMap <sup>b</sup> | 0.257 | 22.9% | – | **0.350** | – |
| Learned everywhere | 0.225 | 46.2% | 8.2% | 0.204 | 1,444 |
| Geometry-first hybrid | 0.243 | 48.3% | 7.9% | 0.194 | 394 |
| **IDEM (ours)** | **0.270** | **52.7%** | **19.2%** | 0.302 | **1.1** |

<sup>a</sup> Runs out of memory on long sequences and is averaged over those it completes.<br>
<sup>b</sup> Uses its own detector and maps only detected objects, so its AP50 is measured on a smaller domain.<br>
The [project page](https://zhangyuanyang21.github.io/IDEM-3DIS/#results) also has the results with ground-truth masks.

</details>

## How it works

Recognizing an object does not show that it moved, because a mask may show another part of the same object. For every mask and candidate object, one network therefore scores three explanations: another object, the same object in place, and the same object moved. IDEM relocates the object only if a move explains the mask better than no move.

The old place is often seen empty too late. IDEM keeps identities open for a fixed lag and corrects them when the evidence arrives.

<p align="center">
  <a href="static/img/method.webp"><img src="static/img/method.webp" width="100%" alt="Overview of IDEM: a likelihood network scores three hypotheses for each mask, and the map holds revisable beliefs about voxel ownership, object presence and instance identity."></a>
</p>

## Code

The code is being prepared.

## Citation

```bibtex
@article{zhang2026seeing,
  title   = {Seeing Is Not Believing: Object Permanence for Online Zero-Shot 3D Segmentation in a Changing World},
  author  = {Zhang, Yuanyang and Yao, Li and Wang, Xinchao},
  journal = {arXiv preprint arXiv:2612.47963},
  year    = {2026}
}
```

## Acknowledgments

IDEM uses masks from [CropFormer](https://github.com/qqlu/Entity) and features from [DINOv2](https://github.com/facebookresearch/dinov2) and [OpenCLIP](https://github.com/mlfoundations/open_clip). We thank the creators of [Aria Digital Twin](https://www.projectaria.com/datasets/adt/), [ScanNet++](https://kaldir.vc.in.tum.de/scannetpp/), [ScanNet](http://www.scan-net.org/), [3RScan](https://waldjohannau.github.io/RIO/), [HOI4D](https://hoi4d.github.io/) and [ReplicaCAD](https://aihabitat.org/datasets/replica_cad/) for their data, and the [Habitat](https://github.com/facebookresearch/habitat-sim) team for the simulator. We also thank the authors of [OnlineAnySeg](https://github.com/yjtang249/OnlineAnySeg), [EmbodiedSAM](https://github.com/xuxw98/ESAM), [Stream3D](https://cvpr.thecvf.com/virtual/2026/poster/40547), [DualMap](https://github.com/Eku127/DualMap), [SAM 2](https://github.com/facebookresearch/sam2) and [IGGT4D](https://github.com/HorizonRobotics/IGGT4D), whose methods we compare with.
