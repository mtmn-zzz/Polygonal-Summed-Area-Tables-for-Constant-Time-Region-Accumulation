// 修改此文件即可替换网页内容。相对路径以 index.html 所在目录为基准。
window.projectContent = {
  "lang": "en",
  "pageTitle": "Polygonal Summed-Area Tables for Constant-Time Region Accumulation",
  "title": "Polygonal Summed-Area Tables for Constant-Time <br/> Region Accumulationg",
  "venue": "IEEE Transactions on Visualization and Computer Graphics",
  "authors": [
    {
      "label": "Liuye Zhao",
      "mark": "1"
    },
    {
      "label": "Sipeng Yang",
      "mark": "1"
    },
    {
      "label": "Yiqian Wu",
      "mark": "1"
    },
    {
      "label": "Leyang Jin",
      "mark": "1"
    },
    {
      "label": "Xinyue Zhao",
      "mark": "1"
    },
    {
      "label": "Xiaogang Jin",
      "mark": "1"
    }
  ],
  "authorNote": "",
  "affiliations": [
    {
      "mark": "1",
      "label": "Zhejiang University"
    }
  ],
  "logos": [],
  "groupLogo": null,
  "resources": [],
  "videos": [],
  "abstractHeading": "Abstract",
  "methodHeading": "Method",
  "methodHtml": "<p></p>",
  "evaluationHtml": "<p>We evaluate our method on three widely used high-quality image datasets: <em>DIV2K</em> [Agustsson and Timofte 2017], <em>Urban100</em> [Huang et al. 2015], and <em>Kodak</em> [Eastman Kodak 1999]. For runtime evaluation, test images are center cropped to fixed resolutions of 1080p and 720p to ensure consistent time comparisons. Images with resolutions smaller than the target size are excluded. In total, the optimization set contains 885 images, and the evaluation set consists of 115 images at 1080p and 139 images at 720p.</p>",
  "resultsVideoHeading": "Results Video",
  "citationHeading": "BibTeX",
  "referencesHeading": "References",
  "abstractHtml": "<p>Summed-area tables (SATs) provide constant-time accumulation over axis-aligned rectangles, but extending this efficiency to more useful non-rectangular regions, such as approximately circular supports used by many image-space operators, remains challenging. <br/><br/> We introduce <em>polygonal summed-area tables</em> (PSAT), an operator-centric reformulation of SAT that expresses exact accumulation over polygonal domains as a composition of prefix-sum and finite-difference operations. By reordering these operators and introducing additional summation directions, PSAT extends SAT-style accumulation from rectangles to polygonal domains while keeping the per-pixel query cost independent of the kernel size. <br/><br/> We show its utility through two representative applications: circular mean filtering and Gaussian blur approximation. For circular mean filtering, PSAT evaluates polygonal approximations of circular regions at varying radii with constant per-pixel cost. For Gaussian blur, PSAT supports weighted combinations of concentric polygons that perform dense accumulation over near-circular supports, avoiding the aliasing artifacts commonly introduced by sparse-sampling approximations while preserving radius-independent runtime. <br/><br/> Experiments show that the proposed PSAT-based formulations achieve high visual quality and low, stable runtime, especially for large kernels where most conventional approaches become increasingly expensive. These results establish PSAT as a practical constant-time building block for a broader class of real-time image filtering and region-aggregation tasks.</p>",
  "mainVideo": {
    "type": "file",
    "src": "content/videos/video.mp4",
    "label": "PSAT filtering results"
  },
  "citation": "@misc{zhao-polygonal-summed-area-tables,\n  title  = {Polygonal Summed-Area Tables for Constant-Time Region Accumulation},\n  author = {Liuye Zhao and Sipeng Yang and Yiqian Wu and Leyang Jin and Xinyue Zhao and Xiaogang Jin}\n}",
  "references": [
    "[Crow 1984] Franklin C. Crow. 1984. Summed-area tables for texture mapping. In Proceedings of the 11th Annual Conference on Computer Graphics and Interactive Techniques. 207–212.",
    "[Agustsson and Timofte 2017] Eirikur Agustsson and Radu Timofte. 2017. NTIRE 2017 challenge on single image super-resolution: Dataset and study. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition Workshops. 126–135.",
    "[Huang et al. 2015] Jia-Bin Huang, Abhishek Singh, and Narendra Ahuja. 2015. Single image super-resolution from transformed self-exemplars. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition. 5197–5206.",
    "[Eastman Kodak 1999] Eastman Kodak. 1999. Kodak lossless true color image suite. http://r0k.us/graphics/kodak/."
  ],
  "footerHtml": "We thank the authors of <a href=\"https://nerfies.github.io/\">Nerfies</a> that kindly open sourced the template of this website."
};
