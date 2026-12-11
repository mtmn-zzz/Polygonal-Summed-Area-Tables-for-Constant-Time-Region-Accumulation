// 修改此文件即可替换网页内容。相对路径以 index.html 所在目录为基准。
window.projectContent = {
  "lang": "en",
  "pageTitle": "3D Gaussian Splatting for Real-Time Radiance Field Rendering",
  "home": {
    "label": "Fungraph home",
    "url": "http://fungraph.inria.fr"
  },
  "navigationLabel": "More Research",
  "navigation": [
    {
      "label": "Fungraph Publications",
      "url": "https://project.inria.fr/fungraph/publications/"
    }
  ],
  "menuLabel": "Menu",
  "title": "3D Gaussian Splatting <br/> for Real-Time Radiance Field Rendering",
  "venue": "SIGGRAPH 2023<br/>(ACM Transactions on Graphics) <br/>",
  "authors": [
    {
      "label": "Bernhard Kerbl",
      "url": "https://scholar.google.at/citations?user=jeasMB0AAAAJ&hl=en",
      "mark": "* 1,2"
    },
    {
      "label": "Georgios Kopanas",
      "url": "https://grgkopanas.github.io/",
      "mark": "* 1,2"
    },
    {
      "label": "Thomas Leimkühler",
      "url": "https://people.mpi-inf.mpg.de/~tleimkue/",
      "mark": "3"
    },
    {
      "label": "George Drettakis",
      "url": "http://www-sop.inria.fr/members/George.Drettakis/",
      "mark": "1,2"
    }
  ],
  "authorNote": "<sup>*</sup> Denotes equal contribution",
  "affiliations": [
    {
      "mark": "1",
      "label": "Inria"
    },
    {
      "mark": "2",
      "label": "Université Côte d'Azur"
    },
    {
      "mark": "3",
      "label": "MPI Informatik"
    }
  ],
  "logos": [
    {
      "mark": "1",
      "url": "https://www.inria.fr/",
      "src": "content/images/inria_logo.png",
      "label": "Inria",
      "width": "15%"
    },
    {
      "mark": "2",
      "url": "https://univ-cotedazur.eu/",
      "src": "content/images/uca_logo.png",
      "label": "Université Côte d'Azur",
      "width": "20%"
    },
    {
      "mark": "3",
      "url": "https://www.mpi-inf.mpg.de",
      "src": "content/images/mpi_logo-01-01.jpg",
      "label": "MPI Informatik",
      "width": "12%"
    }
  ],
  "groupLogo": {
    "url": "https://team.inria.fr/graphdeco/",
    "src": "content/images/graphdeco_logo.png",
    "label": "GraphDeco",
    "width": "30%"
  },
  "resources": [
    [
      {
        "label": "Paper - 115MB",
        "url": "https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/3d_gaussian_splatting_high.pdf",
        "icon": "fas fa-file-pdf"
      },
      {
        "label": "Paper - 25MB",
        "url": "https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/3d_gaussian_splatting_low.pdf",
        "icon": "fas fa-file-pdf"
      }
    ],
    [
      {
        "label": "Code",
        "url": "https://github.com/graphdeco-inria/gaussian-splatting",
        "icon": "fab fa-github"
      },
      {
        "label": "Scenes - 650MB",
        "url": "https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/datasets/input/tandt_db.zip",
        "icon": "fas fa-paperclip"
      },
      {
        "label": "Results - 7GB",
        "url": "https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/evaluation/images.zip",
        "icon": "far fa-clipboard"
      },
      {
        "label": "Group Publ. Page",
        "url": "https://www-sop.inria.fr/reves/Basilic/2023/KKLD23/",
        "icon": "fas fa-align-justify"
      }
    ]
  ],
  "videos": [
    {
      "src": "content/videos/bicycle.mp4",
      "label": "bicycle"
    },
    {
      "src": "content/videos/stump.mp4",
      "label": "stump"
    },
    {
      "src": "content/videos/garden.mp4",
      "label": "garden"
    },
    {
      "src": "content/videos/playroom.mp4",
      "label": "playroom"
    }
  ],
  "abstractHeading": "Abstract",
  "videoHeading": "Video",
  "evaluationHeading": "Evaluation",
  "comparisonHeading": "Visual Comparisons",
  "citationHeading": "BibTeX",
  "fundingHeading": "Acknowledgments and Funding",
  "referencesHeading": "References",
  "abstractHtml": "<p> Radiance Field methods have recently revolutionized novel-view synthesis of scenes captured with multiple photos or videos. However, achieving high visual quality still requires neural networks that are costly to train and render, while recent faster methods inevitably trade off speed for quality. For <b>unbounded and complete scenes</b> (rather than isolated objects) and <b>1080p</b> resolution rendering, no current method can achieve real-time display rates.<br/><br/> </p> <p> We introduce three key elements that allow us to achieve state-of-the-art visual quality while maintaining competitive training times and importantly allow <b>high-quality real-time</b> (≥ 100 fps) novel-view synthesis at <b>1080p</b> resolution. <br/><br/> </p> First, starting from sparse points produced during camera calibration, we represent the scene with <i>3D Gaussians</i> that preserve desirable properties of continuous volumetric radiance fields for scene optimization while avoiding unnecessary computation in empty space; Second, we perform interleaved optimization/density control of the 3D Gaussians, notably optimizing anisotropic covariance to achieve an accurate representation of the scene; Third, we develop a fast visibility-aware rendering algorithm that supports anisotropic splatting and both accelerates training and allows realtime rendering. We demonstrate state-of-the-art visual quality and real-time rendering on several established datasets.",
  "mainVideo": {
    "type": "embed",
    "src": "https://www.youtube.com/embed/T_kXY43VZnk",
    "label": "3D Gaussian Splatting presentation"
  },
  "evaluationHtml": "<p> We tested our algorithm on a total of 13 real scenes taken from previously published datasets and the synthetic Blender dataset. In particular, we tested our approach on the full set of scenes presented in Mip-Nerf360 [Barron 2022], which is the current state of the art in NeRF rendering quality, two scenes from the Tanks and Temples dataset [Knapitsch 2017] and two scenes provided by Deep Blending [Hedman 2018]. For the full evaluation please check the paper and the supplemental. </p>",
  "charts": [
    {
      "src": "content/images/Artboard 19.png",
      "label": "Graph for quality evaluation"
    },
    {
      "src": "content/images/Artboard 22.png",
      "label": "Graph for perfomance evaluation"
    }
  ],
  "comparisons": [
    {
      "left": "content/images/comparisons/mipnerf_bicycle.png",
      "leftLabel": "Mip-NeRF360 [Barron 2022]",
      "right": "content/images/comparisons/ours_bicycle.png",
      "rightLabel": "Ours"
    },
    {
      "left": "content/images/comparisons/plenoxels_stump.png",
      "leftLabel": "Plenoxels [Fridovich-Keil and Yu 2022]",
      "right": "content/images/comparisons/ours_stump.png",
      "rightLabel": "Ours"
    },
    {
      "left": "content/images/comparisons/ingp_garden.JPG",
      "leftLabel": "Instant-NGP [Müller 2022]",
      "right": "content/images/comparisons/ours_garden.png",
      "rightLabel": "Ours"
    },
    {
      "left": "content/images/comparisons/gt_truck.png",
      "leftLabel": "Ground Truth",
      "right": "content/images/comparisons/ours_truck.png",
      "rightLabel": "Ours"
    }
  ],
  "citation": "@Article{kerbl3Dgaussians,\n      author       = {Kerbl, Bernhard and Kopanas, Georgios and Leimk{\\\"u}hler, Thomas and Drettakis, George},\n      title        = {3D Gaussian Splatting for Real-Time Radiance Field Rendering},\n      journal      = {ACM Transactions on Graphics},\n      number       = {4},\n      volume       = {42},\n      month        = {July},\n      year         = {2023},\n      url          = {https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/}\n}",
  "fundingLogo": {
    "src": "content/images/erc.jpg",
    "label": "European Research Council"
  },
  "fundingHtml": "This research was funded by the ERC Advanced grant <a href=\"http://fungraph.inria.fr\">FUNGRAPH</a> No 788065. The authors are grateful to Adobe for generous donations, the OPAL infrastructure from Université Côte d’Azur and for the HPC resources from GENCI–IDRIS (Grant 2022-AD011013409). The authors thank the anonymous reviewers for their valuable feedback, P. Hedman and A. Tewari for proofreading earlier drafts also T. Müller, A. Yu and S. Fridovich-Keil for helping with the comparisons.",
  "references": [
    "[Müller 2022] Müller, T., Evans, A., Schied, C. and Keller, A., 2022. Instant neural graphics primitives with a multiresolution hash encoding",
    "[Hedman 2018] Hedman, P., Philip, J., Price, T., Frahm, J.M., Drettakis, G. and Brostow, G., 2018. Deep blending for free-viewpoint image-based rendering. ACM Transactions on Graphics (TOG), 37(6), pp.1-15.",
    "[Barron 2022] Barron, Jonathan T., et al. \"Mip-nerf 360: Unbounded anti-aliased neural radiance fields.\" Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition. 2022.",
    "[Fridovich-Keil and Yu 2022] Fridovich-Keil, Sara, et al. \"Plenoxels: Radiance fields without neural networks.\" Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition. 2022.",
    "[Knapitsch 2017] Knapitsch, Arno, et al. \"Tanks and temples: Benchmarking large-scale scene reconstruction.\" ACM Transactions on Graphics (ToG) 36.4 (2017): 1-13."
  ],
  "footerLinks": [
    {
      "url": "http://www-sop.inria.fr/reves/Basilic/2021/KPLD21/",
      "icon": "fas fa-file-pdf",
      "label": "Publication"
    },
    {
      "url": "#top",
      "icon": "fab fa-github",
      "label": "Back to top"
    }
  ],
  "footerHtml": "We thank the authors of <a href=\"https://nerfies.github.io/\">Nerfies</a> that kindly open sourced the template of this website."
};
