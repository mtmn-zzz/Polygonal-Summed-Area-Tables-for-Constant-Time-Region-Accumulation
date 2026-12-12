(() => {
  "use strict";
const DATA={
  "circular": {
    "title": "Circular Mean Filtering",
    "symbol": "r",
    "axis": "Radius (r)",
    "scales": [
      8,
      16,
      32,
      64
    ],
    "methods": [
      {
        "name": "Standard",
        "values": [
          {
            "1080p": {
              "time": 25.18,
              "psnr": null
            },
            "720p": {
              "time": 17.49,
              "psnr": null
            }
          },
          {
            "1080p": {
              "time": 103.27,
              "psnr": null
            },
            "720p": {
              "time": 68.25,
              "psnr": null
            }
          },
          {
            "1080p": {
              "time": 397.86,
              "psnr": null
            },
            "720p": {
              "time": 273.64,
              "psnr": null
            }
          },
          {
            "1080p": {
              "time": 1607.08,
              "psnr": null
            },
            "720p": {
              "time": 1015.07,
              "psnr": null
            }
          }
        ]
      },
      {
        "name": "Symmetric Conv.",
        "values": [
          {
            "1080p": {
              "time": 16.72,
              "psnr": 44.04
            },
            "720p": {
              "time": 11.08,
              "psnr": 46.17
            }
          },
          {
            "1080p": {
              "time": 30.48,
              "psnr": 43.92
            },
            "720p": {
              "time": 22.64,
              "psnr": 44.35
            }
          },
          {
            "1080p": {
              "time": 61.35,
              "psnr": 43.51
            },
            "720p": {
              "time": 45.82,
              "psnr": 43.78
            }
          },
          {
            "1080p": {
              "time": 121.95,
              "psnr": 42.86
            },
            "720p": {
              "time": 93.07,
              "psnr": 43.01
            }
          }
        ]
      },
      {
        "name": "Circular DoF",
        "values": [
          {
            "1080p": {
              "time": 9.67,
              "psnr": 40.88
            },
            "720p": {
              "time": 6.84,
              "psnr": 41.05
            }
          },
          {
            "1080p": {
              "time": 18.05,
              "psnr": 40.72
            },
            "720p": {
              "time": 12.63,
              "psnr": 40.94
            }
          },
          {
            "1080p": {
              "time": 37.27,
              "psnr": 40.21
            },
            "720p": {
              "time": 25.16,
              "psnr": 40.63
            }
          },
          {
            "1080p": {
              "time": 72.48,
              "psnr": 39.94
            },
            "720p": {
              "time": 60.08,
              "psnr": 40.56
            }
          }
        ]
      },
      {
        "name": "Low-Rank Filtering",
        "values": [
          {
            "1080p": {
              "time": 0.39,
              "psnr": 43.29
            },
            "720p": {
              "time": 0.3,
              "psnr": 43.61
            }
          },
          {
            "1080p": {
              "time": 0.85,
              "psnr": 43.16
            },
            "720p": {
              "time": 0.61,
              "psnr": 43.57
            }
          },
          {
            "1080p": {
              "time": 1.74,
              "psnr": 42.39
            },
            "720p": {
              "time": 1.39,
              "psnr": 42.67
            }
          },
          {
            "1080p": {
              "time": 2.36,
              "psnr": 42.36
            },
            "720p": {
              "time": 2.06,
              "psnr": 42.41
            }
          }
        ]
      },
      {
        "name": "Recursive Filtering",
        "values": [
          {
            "1080p": {
              "time": 1.89,
              "psnr": 57.39
            },
            "720p": {
              "time": 1.67,
              "psnr": 58.02
            }
          },
          {
            "1080p": {
              "time": 2.41,
              "psnr": 56.84
            },
            "720p": {
              "time": 2.1,
              "psnr": 57.26
            }
          },
          {
            "1080p": {
              "time": 5.13,
              "psnr": 56.02
            },
            "720p": {
              "time": 4.25,
              "psnr": 56.74
            }
          },
          {
            "1080p": {
              "time": 8.9,
              "psnr": 55.83
            },
            "720p": {
              "time": 7.67,
              "psnr": 56.27
            }
          }
        ]
      },
      {
        "name": "Sparse Conv.",
        "values": [
          {
            "1080p": {
              "time": 0.67,
              "psnr": 31.14
            },
            "720p": {
              "time": 0.56,
              "psnr": 31.78
            }
          },
          {
            "1080p": {
              "time": 0.63,
              "psnr": 31.0
            },
            "720p": {
              "time": 0.58,
              "psnr": 31.58
            }
          },
          {
            "1080p": {
              "time": 0.64,
              "psnr": 30.93
            },
            "720p": {
              "time": 0.52,
              "psnr": 31.26
            }
          },
          {
            "1080p": {
              "time": 0.71,
              "psnr": 30.85
            },
            "720p": {
              "time": 0.55,
              "psnr": 31.07
            }
          }
        ]
      },
      {
        "name": "NPP Box Filtering",
        "values": [
          {
            "1080p": {
              "time": 0.58,
              "psnr": 28.18
            },
            "720p": {
              "time": 0.51,
              "psnr": 28.36
            }
          },
          {
            "1080p": {
              "time": 1.07,
              "psnr": 28.09
            },
            "720p": {
              "time": 0.86,
              "psnr": 28.24
            }
          },
          {
            "1080p": {
              "time": 2.19,
              "psnr": 27.9
            },
            "720p": {
              "time": 1.72,
              "psnr": 28.17
            }
          },
          {
            "1080p": {
              "time": 3.94,
              "psnr": 27.84
            },
            "720p": {
              "time": 3.23,
              "psnr": 28.03
            }
          }
        ]
      },
      {
        "name": "OCV Box Filtering",
        "values": [
          {
            "1080p": {
              "time": 0.63,
              "psnr": 28.45
            },
            "720p": {
              "time": 0.4,
              "psnr": 28.57
            }
          },
          {
            "1080p": {
              "time": 1.17,
              "psnr": 28.39
            },
            "720p": {
              "time": 0.82,
              "psnr": 28.52
            }
          },
          {
            "1080p": {
              "time": 2.4,
              "psnr": 28.3
            },
            "720p": {
              "time": 1.53,
              "psnr": 28.48
            }
          },
          {
            "1080p": {
              "time": 4.79,
              "psnr": 28.16
            },
            "720p": {
              "time": 3.01,
              "psnr": 28.41
            }
          }
        ]
      },
      {
        "name": "SciPy Box Filtering",
        "values": [
          {
            "1080p": {
              "time": 0.52,
              "psnr": 28.37
            },
            "720p": {
              "time": 0.37,
              "psnr": 28.51
            }
          },
          {
            "1080p": {
              "time": 0.98,
              "psnr": 28.05
            },
            "720p": {
              "time": 0.81,
              "psnr": 28.44
            }
          },
          {
            "1080p": {
              "time": 1.87,
              "psnr": 27.84
            },
            "720p": {
              "time": 1.44,
              "psnr": 28.37
            }
          },
          {
            "1080p": {
              "time": 3.84,
              "psnr": 27.66
            },
            "720p": {
              "time": 2.86,
              "psnr": 28.19
            }
          }
        ]
      },
      {
        "name": "Ours",
        "values": [
          {
            "1080p": {
              "time": 0.44,
              "psnr": 51.67
            },
            "720p": {
              "time": 0.35,
              "psnr": 51.92
            }
          },
          {
            "1080p": {
              "time": 0.46,
              "psnr": 49.96
            },
            "720p": {
              "time": 0.34,
              "psnr": 50.83
            }
          },
          {
            "1080p": {
              "time": 0.45,
              "psnr": 49.47
            },
            "720p": {
              "time": 0.35,
              "psnr": 49.97
            }
          },
          {
            "1080p": {
              "time": 0.43,
              "psnr": 48.75
            },
            "720p": {
              "time": 0.32,
              "psnr": 49.14
            }
          }
        ]
      }
    ]
  },
  "gaussian": {
    "title": "Gaussian Filtering",
    "symbol": "σ",
    "axis": "Standard deviation (σ)",
    "scales": [
      16,
      32,
      64,
      96
    ],
    "methods": [
      {
        "name": "Standard Gauss.",
        "values": [
          {
            "1080p": {
              "time": 97.62,
              "psnr": null
            },
            "720p": {
              "time": 48.61,
              "psnr": null
            }
          },
          {
            "1080p": {
              "time": 371.43,
              "psnr": null
            },
            "720p": {
              "time": 165.38,
              "psnr": null
            }
          },
          {
            "1080p": {
              "time": 805.83,
              "psnr": null
            },
            "720p": {
              "time": 360.28,
              "psnr": null
            }
          },
          {
            "1080p": {
              "time": 1304.68,
              "psnr": null
            },
            "720p": {
              "time": 497.24,
              "psnr": null
            }
          }
        ]
      },
      {
        "name": "Separable Gauss.",
        "values": [
          {
            "1080p": {
              "time": 1.04,
              "psnr": 75.94
            },
            "720p": {
              "time": 0.52,
              "psnr": 74.43
            }
          },
          {
            "1080p": {
              "time": 1.96,
              "psnr": 75.83
            },
            "720p": {
              "time": 0.77,
              "psnr": 75.54
            }
          },
          {
            "1080p": {
              "time": 5.87,
              "psnr": 73.27
            },
            "720p": {
              "time": 2.93,
              "psnr": 73.94
            }
          },
          {
            "1080p": {
              "time": 9.37,
              "psnr": 72.46
            },
            "720p": {
              "time": 4.82,
              "psnr": 73.01
            }
          }
        ]
      },
      {
        "name": "IIR-VYV",
        "values": [
          {
            "1080p": {
              "time": 0.8,
              "psnr": 45.1
            },
            "720p": {
              "time": 0.51,
              "psnr": 45.92
            }
          },
          {
            "1080p": {
              "time": 0.83,
              "psnr": 44.89
            },
            "720p": {
              "time": 0.46,
              "psnr": 45.86
            }
          },
          {
            "1080p": {
              "time": 0.85,
              "psnr": 46.02
            },
            "720p": {
              "time": 0.48,
              "psnr": 44.37
            }
          },
          {
            "1080p": {
              "time": 0.86,
              "psnr": 45.63
            },
            "720p": {
              "time": 0.49,
              "psnr": 45.21
            }
          }
        ]
      },
      {
        "name": "IIR-Deriche",
        "values": [
          {
            "1080p": {
              "time": 0.78,
              "psnr": 45.17
            },
            "720p": {
              "time": 0.53,
              "psnr": 46.34
            }
          },
          {
            "1080p": {
              "time": 0.72,
              "psnr": 43.86
            },
            "720p": {
              "time": 0.41,
              "psnr": 46.07
            }
          },
          {
            "1080p": {
              "time": 0.73,
              "psnr": 44.06
            },
            "720p": {
              "time": 0.45,
              "psnr": 45.89
            }
          },
          {
            "1080p": {
              "time": 0.81,
              "psnr": 43.58
            },
            "720p": {
              "time": 0.48,
              "psnr": 44.95
            }
          }
        ]
      },
      {
        "name": "Recursive Filtering",
        "values": [
          {
            "1080p": {
              "time": 0.68,
              "psnr": 49.04
            },
            "720p": {
              "time": 0.4,
              "psnr": 47.37
            }
          },
          {
            "1080p": {
              "time": 0.79,
              "psnr": 47.21
            },
            "720p": {
              "time": 0.59,
              "psnr": 46.62
            }
          },
          {
            "1080p": {
              "time": 0.76,
              "psnr": 46.39
            },
            "720p": {
              "time": 0.57,
              "psnr": 46.23
            }
          },
          {
            "1080p": {
              "time": 0.75,
              "psnr": 46.13
            },
            "720p": {
              "time": 0.61,
              "psnr": 45.74
            }
          }
        ]
      },
      {
        "name": "Repeated Box.",
        "values": [
          {
            "1080p": {
              "time": 0.69,
              "psnr": 48.36
            },
            "720p": {
              "time": 0.43,
              "psnr": 48.03
            }
          },
          {
            "1080p": {
              "time": 0.74,
              "psnr": 45.31
            },
            "720p": {
              "time": 0.57,
              "psnr": 46.29
            }
          },
          {
            "1080p": {
              "time": 0.78,
              "psnr": 44.17
            },
            "720p": {
              "time": 0.63,
              "psnr": 45.33
            }
          },
          {
            "1080p": {
              "time": 0.83,
              "psnr": 41.74
            },
            "720p": {
              "time": 0.72,
              "psnr": 42.91
            }
          }
        ]
      },
      {
        "name": "Mipmap",
        "values": [
          {
            "1080p": {
              "time": 0.17,
              "psnr": 23.18
            },
            "720p": {
              "time": 0.14,
              "psnr": 24.18
            }
          },
          {
            "1080p": {
              "time": 0.22,
              "psnr": 22.94
            },
            "720p": {
              "time": 0.18,
              "psnr": 22.62
            }
          },
          {
            "1080p": {
              "time": 0.28,
              "psnr": 22.67
            },
            "720p": {
              "time": 0.26,
              "psnr": 22.07
            }
          },
          {
            "1080p": {
              "time": 0.34,
              "psnr": 20.89
            },
            "720p": {
              "time": 0.32,
              "psnr": 19.95
            }
          }
        ]
      },
      {
        "name": "Kawase",
        "values": [
          {
            "1080p": {
              "time": 0.48,
              "psnr": 38.02
            },
            "720p": {
              "time": 0.41,
              "psnr": 37.95
            }
          },
          {
            "1080p": {
              "time": 1.34,
              "psnr": 28.63
            },
            "720p": {
              "time": 0.73,
              "psnr": 29.06
            }
          },
          {
            "1080p": {
              "time": 3.67,
              "psnr": 26.95
            },
            "720p": {
              "time": 1.9,
              "psnr": 27.38
            }
          },
          {
            "1080p": {
              "time": 5.73,
              "psnr": 26.94
            },
            "720p": {
              "time": 3.45,
              "psnr": 26.13
            }
          }
        ]
      },
      {
        "name": "Dual Filter",
        "values": [
          {
            "1080p": {
              "time": 0.48,
              "psnr": 39.27
            },
            "720p": {
              "time": 0.47,
              "psnr": 38.03
            }
          },
          {
            "1080p": {
              "time": 0.9,
              "psnr": 32.57
            },
            "720p": {
              "time": 0.51,
              "psnr": 30.98
            }
          },
          {
            "1080p": {
              "time": 2.35,
              "psnr": 30.01
            },
            "720p": {
              "time": 1.49,
              "psnr": 29.94
            }
          },
          {
            "1080p": {
              "time": 2.76,
              "psnr": 31.59
            },
            "720p": {
              "time": 1.54,
              "psnr": 30.45
            }
          }
        ]
      },
      {
        "name": "B-Spline",
        "values": [
          {
            "1080p": {
              "time": 1.31,
              "psnr": 50.31
            },
            "720p": {
              "time": 1.27,
              "psnr": 50.86
            }
          },
          {
            "1080p": {
              "time": 1.98,
              "psnr": 49.27
            },
            "720p": {
              "time": 1.76,
              "psnr": 50.03
            }
          },
          {
            "1080p": {
              "time": 2.36,
              "psnr": 48.24
            },
            "720p": {
              "time": 2.05,
              "psnr": 49.53
            }
          },
          {
            "1080p": {
              "time": 3.52,
              "psnr": 48.06
            },
            "720p": {
              "time": 3.27,
              "psnr": 48.89
            }
          }
        ]
      },
      {
        "name": "Sparse Conv.",
        "values": [
          {
            "1080p": {
              "time": 0.46,
              "psnr": 46.54
            },
            "720p": {
              "time": 0.37,
              "psnr": 47.23
            }
          },
          {
            "1080p": {
              "time": 0.93,
              "psnr": 39.82
            },
            "720p": {
              "time": 0.49,
              "psnr": 40.85
            }
          },
          {
            "1080p": {
              "time": 2.03,
              "psnr": 27.96
            },
            "720p": {
              "time": 1.06,
              "psnr": 31.02
            }
          },
          {
            "1080p": {
              "time": 2.76,
              "psnr": 25.84
            },
            "720p": {
              "time": 1.89,
              "psnr": 26.31
            }
          }
        ]
      },
      {
        "name": "NPP Gauss.",
        "values": [
          {
            "1080p": {
              "time": 2.43,
              "psnr": 62.69
            },
            "720p": {
              "time": 1.47,
              "psnr": 63.27
            }
          },
          {
            "1080p": {
              "time": 5.07,
              "psnr": 61.76
            },
            "720p": {
              "time": 3.26,
              "psnr": 63.01
            }
          },
          {
            "1080p": {
              "time": 11.35,
              "psnr": 59.28
            },
            "720p": {
              "time": 7.5,
              "psnr": 62.34
            }
          },
          {
            "1080p": {
              "time": 24.69,
              "psnr": 58.33
            },
            "720p": {
              "time": 18.49,
              "psnr": 60.17
            }
          }
        ]
      },
      {
        "name": "Ours",
        "values": [
          {
            "1080p": {
              "time": 0.44,
              "psnr": 49.96
            },
            "720p": {
              "time": 0.33,
              "psnr": 48.27
            }
          },
          {
            "1080p": {
              "time": 0.44,
              "psnr": 47.52
            },
            "720p": {
              "time": 0.35,
              "psnr": 48.61
            }
          },
          {
            "1080p": {
              "time": 0.46,
              "psnr": 47.81
            },
            "720p": {
              "time": 0.34,
              "psnr": 47.29
            }
          },
          {
            "1080p": {
              "time": 0.47,
              "psnr": 46.9
            },
            "720p": {
              "time": 0.34,
              "psnr": 46.21
            }
          }
        ]
      }
    ]
  }
};
const keys=['circular','gaussian'];const $=id=>document.getElementById(id);const NS='http://www.w3.org/2000/svg';
const colors={'Ours':'#1262cf','Standard':'#576477','Standard Gauss.':'#576477','Symmetric Conv.':'#b18439','Circular DoF':'#a05ca6','Low-Rank Filtering':'#188877','Recursive Filtering':'#cc5d46','Sparse Conv.':'#7765b9','NPP Box Filtering':'#a16b4f','OCV Box Filtering':'#65864c','SciPy Box Filtering':'#4d9ca8','Separable Gauss.':'#187f70','IIR-VYV':'#9e6d3a','IIR-Deriche':'#7d8c46','Repeated Box.':'#986098','Mipmap':'#a96a51','Kawase':'#45a0a5','Dual Filter':'#757d9a','B-Spline':'#bf8937','NPP Gauss.':'#bf547f'};
const state={line:{res:'1080p',axis:'Log'},scatter:{res:'1080p',axis:'Log'},scale:{circular:3,gaussian:3}};const hidden={};const cards={};
function svg(tag,attrs={},label){const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(label!==undefined)el.textContent=label;return el}
function buttonGroup(el,options,get,set){el.replaceChildren();options.forEach(([val,label])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(get()===val));b.onclick=()=>{set(val);buttonGroup(el,options,get,set)};el.append(b)})}
const resOpts=[['1080p','1080p'],['720p','720p']],axisOpts=[['Log','Log'],['Linear','Linear']];
for(const kind of ['line','scatter']){buttonGroup($(kind+'-resolution'),resOpts,()=>state[kind].res,v=>{state[kind].res=v;drawKind(kind)});buttonGroup($(kind+'-axis'),axisOpts,()=>state[kind].axis,v=>{state[kind].axis=v;drawKind(kind)})}
function makeCard(kind,key){const ds=DATA[key],id=kind+'-'+key;hidden[id]=new Set();const card=document.createElement('article');card.className='card';card.innerHTML=`<div class="card-head"><h4>${ds.title}</h4><div class="scale-control"></div></div><div class="plot-wrap"><svg class="plot" viewBox="0 0 640 340" role="img" aria-label="${ds.title} ${kind==='line'?'runtime line chart':'runtime and PSNR scatter plot'}"></svg><div class="tooltip" role="status"></div></div><div class="legend-actions"><button class="linkbtn all">Show all</button><button class="linkbtn only">Ours only</button></div><div class="legend"></div>`;$(kind+'-grid').append(card);cards[id]=card;
const sc=card.querySelector('.scale-control');if(kind==='scatter'){sc.className='seg';buttonGroup(sc,ds.scales.map((s,i)=>[i,ds.symbol+' = '+s]),()=>state.scale[key],v=>{state.scale[key]=v;draw(kind,key)})}else{sc.remove()}
card.querySelector('.all').onclick=()=>{hidden[id].clear();draw(kind,key)};card.querySelector('.only').onclick=()=>{hidden[id]=new Set(ds.methods.filter(m=>m.name!=='Ours').map(m=>m.name));draw(kind,key)};
}
function niceMax(max){if(max<=0)return 1;const p=10**Math.floor(Math.log10(max));return Math.ceil(max/p*2)/2*p}
function logTicks(min,max){let a=Math.floor(Math.log10(min)),b=Math.ceil(Math.log10(max));if(a===b)b++;return {min:10**a,max:10**b,ticks:Array.from({length:b-a+1},(_,i)=>10**(a+i))}}
function linearTicks(max){const top=niceMax(max*1.06);return {min:0,max:top,ticks:Array.from({length:6},(_,i)=>top*i/5)}}
function fmt(n){return n>=1000?n.toLocaleString('en-US',{maximumFractionDigits:2}):String(Number(n.toPrecision(5)))}
function showTip(card,event,method,scale,val,key){const tip=card.querySelector('.tooltip');const wrap=card.querySelector('.plot-wrap');tip.innerHTML=`<b>${method}</b><br><span>${DATA[key].symbol} = ${scale} · ${state[card.dataset.kind].res}</span><br>Runtime: <b>${val.time.toFixed(2)} ms</b><br>PSNR: <b>${val.psnr===null?'∞':val.psnr.toFixed(2)+' dB'}</b>`;tip.style.display='block';const rect=wrap.getBoundingClientRect(),target=event.currentTarget.getBoundingClientRect();const x=(event.type==='focus'?target.left+target.width/2:event.clientX)-rect.left;const y=(event.type==='focus'?target.top:event.clientY)-rect.top;tip.style.left=Math.max(0,Math.min(x+10,rect.width-tip.offsetWidth-4))+'px';tip.style.top=Math.max(0,y-tip.offsetHeight-8)+'px'}
function draw(kind,key){const ds=DATA[key],id=kind+'-'+key,card=cards[id],g=card.querySelector('svg'),res=state[kind].res,log=state[kind].axis==='Log',idx=state.scale[key];card.dataset.kind=kind;g.replaceChildren();card.querySelector('.tooltip').style.display='none';const ms=ds.methods.filter(m=>!hidden[id].has(m.name)&&(kind==='line'||m.values[idx][res].psnr!==null));const all=ms.flatMap(m=>kind==='line'?m.values.map(v=>v[res]):[m.values[idx][res]]);const vals=all.map(v=>v.time);const runtime=vals.length?(log?logTicks(Math.min(...vals),Math.max(...vals)):linearTicks(Math.max(...vals))):(log?{min:.1,max:10,ticks:[.1,1,10]}:linearTicks(1));const L=65,R=20,T=18,B=58,W=640-L-R,H=340-T-B;const f=(v,min,max,isLog)=>isLog?(Math.log10(v)-Math.log10(min))/(Math.log10(max)-Math.log10(min)):(v-min)/(max-min);const rx=v=>L+W*f(v,runtime.min,runtime.max,log),ry=v=>T+H*(1-f(v,runtime.min,runtime.max,log));const sx=i=>L+W*(ds.scales[i]-ds.scales[0])/(ds.scales.at(-1)-ds.scales[0]);const psMin=all.length&&kind==='scatter'?Math.floor(Math.min(...all.map(v=>v.psnr))/10)*10:0;const psMax=all.length&&kind==='scatter'?Math.ceil((Math.max(...all.map(v=>v.psnr))+1)/10)*10:80;const py=v=>T+H*(1-(v-psMin)/(psMax-psMin));
function add(tag,a,t){const el=svg(tag,a,t);g.append(el);return el}function yTick(y,label){add('line',{x1:L,x2:L+W,y1:y,y2:y,class:'gridline'});add('text',{x:L-9,y:y+4,'text-anchor':'end',class:'axis'},label)}function xTick(x,label){add('line',{x1:x,x2:x,y1:T,y2:T+H,class:'gridline'});add('text',{x,y:T+H+19,'text-anchor':'middle',class:'axis'},label)}
if(kind==='line'){runtime.ticks.forEach(v=>yTick(ry(v),fmt(v)));ds.scales.forEach((v,i)=>xTick(sx(i),v))}else{for(let v=psMin;v<=psMax;v+=10)yTick(py(v),v);runtime.ticks.forEach(v=>xTick(rx(v),fmt(v)))}add('path',{d:`M${L} ${T}V${T+H}H${L+W}`,fill:'none',class:'axisline'});add('text',{x:L+W/2,y:330,'text-anchor':'middle',class:'axis-title'},kind==='line'?ds.axis:`Runtime (ms)${log?' · log scale':''}`);add('text',{transform:`translate(15 ${T+H/2}) rotate(-90)`,'text-anchor':'middle',class:'axis-title'},kind==='line'?`Runtime (ms)${log?' · log scale':''}`:'PSNR (dB)');
if(!ms.length)add('text',{x:L+W/2,y:T+H/2,'text-anchor':'middle',class:'empty'},'No methods selected');
for(const m of ms){const ours=m.name==='Ours',color=colors[m.name]||'#888';const points=kind==='line'?m.values.map((v,i)=>({x:sx(i),y:ry(v[res].time),v:v[res],s:ds.scales[i]})):[{x:rx(m.values[idx][res].time),y:py(m.values[idx][res].psnr),v:m.values[idx][res],s:ds.scales[idx]}];if(kind==='line')add('polyline',{points:points.map(p=>p.x+','+p.y).join(' '),fill:'none',stroke:color,'stroke-width':ours?3.4:1.6,'stroke-opacity':ours?1:.8,'stroke-dasharray':m.name.startsWith('Standard')?'6 4':'none','stroke-linejoin':'round'});for(const p of points){const mark=add('circle',{cx:p.x,cy:p.y,r:ours?5.7:kind==='line'?3:4.5,fill:color,stroke:'#fff','stroke-width':1.2,class:'mark',tabindex:0,'aria-label':`${m.name}, ${ds.symbol} ${p.s}, ${res}, runtime ${p.v.time.toFixed(2)} ms, PSNR ${p.v.psnr===null?'infinite':p.v.psnr.toFixed(2)+' dB'}`});mark.addEventListener('mouseenter',e=>showTip(card,e,m.name,p.s,p.v,key));mark.addEventListener('mousemove',e=>showTip(card,e,m.name,p.s,p.v,key));mark.addEventListener('focus',e=>showTip(card,e,m.name,p.s,p.v,key));for(const ev of ['mouseleave','blur'])mark.addEventListener(ev,()=>card.querySelector('.tooltip').style.display='none');if(ours&&kind==='scatter')add('text',{x:p.x+9,y:p.y-9,fill:color,'font-size':12,'font-weight':750,'paint-order':'stroke',stroke:'#fff','stroke-width':3},'Ours')}}
const legend=card.querySelector('.legend');legend.replaceChildren();const methods=kind==='scatter'?ds.methods.filter(m=>m.values[idx][res].psnr!==null):ds.methods;for(const m of methods){const b=document.createElement('button');b.type='button';b.className=(hidden[id].has(m.name)?'off ':'')+(m.name==='Ours'?'ours':'');b.setAttribute('aria-pressed',String(!hidden[id].has(m.name)));b.innerHTML=`<i class="swatch" style="--c:${colors[m.name]}"></i>${m.name}`;b.onclick=()=>{if(hidden[id].has(m.name))hidden[id].delete(m.name);else hidden[id].add(m.name);draw(kind,key)};legend.append(b)}
}
function drawKind(kind){for(const key of keys)draw(kind,key)}
for(const kind of ['line','scatter'])for(const key of keys){makeCard(kind,key);draw(kind,key)}
})();
