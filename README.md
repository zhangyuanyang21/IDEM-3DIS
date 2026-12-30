# Seeing Is Not Believing: Object Permanence for Online Zero-Shot 3D Segmentation in a Changing World

Yuanyang Zhang<sup>1,2</sup>, Li Yao<sup>1,†</sup>, Xinchao Wang<sup>2</sup>

<sup>1</sup> School of Computer Science and Engineering, Southeast University, Nanjing, China<br>
<sup>2</sup> National University of Singapore, Singapore<br>
<sup>†</sup> Corresponding author

**[Project page](https://zhangyuanyang21.github.io/IDEM-3DIS/)** with an interactive comparison and the video. The arXiv link will be added once the paper is announced.

[![Teaser](static/img/teaser.jpg)](https://zhangyuanyang21.github.io/IDEM-3DIS/)

**Seeing is not believing.** A can is carried from a table (1) by hand (2) to a bin (3). Stream3D leaves a ghost at the old place and merges the can into the bin. Learned association takes the can for a new object. IDEM keeps its identity. In a static scene (bottom), learned association relocates objects 738 times and IDEM never.

## Abstract

Online zero-shot 3D instance segmentation lifts 2D foundation-model masks into a growing map and usually assumes that the scene does not change. However, people may move objects during the scan. The map then keeps a ghost at the old place and may erase the object at the new place or treat it as new. A natural remedy is to learn which object each mask shows and relocate the object when its mask appears elsewhere. Yet even with correct identities, this wrongly relocates objects hundreds of times per scene on a static indoor benchmark, because the mask may show another part of the same object. We therefore present Identity DEcoupled from Motion (IDEM), which treats a move as a hypothesis to test, not a consequence of recognizing the object. A learned network scores whether a mask shows another object, the same object in place or the same object moved, and IDEM relocates the object only if a move explains the mask better than no move. As the old place is often seen empty only after the object appears elsewhere, or never, IDEM keeps identities open for a fixed lag and restores them by matching new objects to earlier ones no longer seen. With CropFormer masks on 60 test recordings from the public Aria Digital Twin dataset, existing online zero-shot segmenters recover at most 9% of the moved objects. Our own hybrid of rules and learned association recovers 48% and keeps the identity of 8%, and IDEM raises these shares to 53% and 19%, at a higher AP50. Its gains in identity and AP50 also hold with SLAM poses, on synthetic scenes and in unseen rooms from 3RScan. On static ScanNet++, where every relocation is an error, IDEM makes about one per scene instead of hundreds and raises AP50 from the hybrid's 0.194 to 0.302.

## Code

The code is being prepared.

## Citation

```bibtex
@article{zhang2026seeing,
  title   = {Seeing Is Not Believing: Object Permanence for Online Zero-Shot 3D Segmentation in a Changing World},
  author  = {Zhang, Yuanyang and Yao, Li and Wang, Xinchao},
  journal = {arXiv preprint},
  year    = {2026}
}
```
