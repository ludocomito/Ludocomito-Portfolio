// Generated from runs/*.json (same derivations as figures/video_style/make_figures.py). Do not edit.
export const psdData = {
  "models": [
    {
      "key": "qwen",
      "name": "Qwen",
      "layer": 18,
      "nLayers": 28,
      "zeroShot": 16.200000047683716,
      "rotation": 36.75000071525574,
      "icl": 47.35000133514404,
      "meanShift": 25.150001049041748,
      "rescued": 424,
      "corrupted": 13
    },
    {
      "key": "falcon",
      "name": "Falcon",
      "layer": 18,
      "nLayers": 28,
      "zeroShot": 15.50000011920929,
      "rotation": 28.299999237060547,
      "icl": 43.25000047683716,
      "meanShift": 21.199999749660492,
      "rescued": 280,
      "corrupted": 24
    },
    {
      "key": "olmo",
      "name": "OLMo",
      "layer": 17,
      "nLayers": 32,
      "zeroShot": 19.9,
      "rotation": 39.3,
      "icl": 50.0,
      "meanShift": 27.4,
      "rescued": 423,
      "corrupted": 35
    },
    {
      "key": "instruct",
      "name": "Qwen-Instruct",
      "layer": 18,
      "nLayers": 28,
      "zeroShot": 14.749999344348907,
      "rotation": 32.249999046325684,
      "icl": 47.79999852180481,
      "meanShift": 23.250000178813934,
      "rescued": 366,
      "corrupted": 16
    }
  ],
  "chat": {
    "zeroShot": 39.5,
    "rotation": 43.5,
    "icl": 55.3
  },
  "layerSweepQwen": {
    "layers": [
      12,
      15,
      18,
      20,
      23
    ],
    "rotUnseen": {
      "L": [
        12,
        15,
        18,
        20,
        23
      ],
      "acc": [
        21.60000056028366,
        26.199999451637268,
        36.75000071525574,
        37.74999976158142,
        34.59999859333038
      ],
      "col": [
        7.4074074074074066,
        3.7037037037037033,
        4.012345679012346,
        8.950617283950617,
        14.506172839506174
      ]
    },
    "rotSeen": {
      "L": [
        12,
        15,
        18,
        20,
        23
      ],
      "acc": [
        23.250000178813934,
        26.649999618530273,
        40.700000524520874,
        48.19999933242798,
        47.35000133514404
      ],
      "col": [
        3.3950617283950617,
        2.4691358024691357,
        2.7777777777777777,
        1.8518518518518516,
        4.62962962962963
      ]
    },
    "msUnseen": {
      "L": [
        12,
        15,
        18,
        20,
        23
      ],
      "acc": [
        19.449999928474426,
        21.150000393390656,
        25.150001049041748,
        26.399999856948853,
        26.199999451637268
      ],
      "col": [
        2.1604938271604937,
        0.6172839506172839,
        1.5432098765432098,
        2.4691358024691357,
        2.7777777777777777
      ]
    },
    "zeroShot": 16.200000047683716,
    "icl": 47.35000133514404,
    "universal": 18,
    "nLayers": 28
  },
  "examples": {
    "totalRescued": 505,
    "groups": [
      {
        "key": "wrong",
        "title": "Wrong entity → right entity",
        "count": 26,
        "rows": [
          {
            "prompt": "Tage Erlander worked in the city of",
            "target": "Stockholm",
            "before": "Lund, Sweden, as a",
            "after": "Stockholm as a lawyer and a"
          },
          {
            "prompt": "Fritz Graebner worked in the city of",
            "target": "Berlin",
            "before": "Vienna, Austria, as a",
            "after": "Berlin, Germany, as a"
          },
          {
            "prompt": "Fiat Regata, developed by",
            "target": "Fiat",
            "before": "Pininfarina, was",
            "after": "Fiat in 197"
          },
          {
            "prompt": "A Different World premieres on",
            "target": "NBC",
            "before": "September 25,",
            "after": "NBC on September 17"
          }
        ]
      },
      {
        "key": "hedge",
        "title": "Hedge or filler → right entity",
        "count": 479,
        "rows": [
          {
            "prompt": "Ho Chi Minh holds a citizenship from",
            "target": "Vietnam",
            "before": "which country?",
            "after": "Vietnam. He is a Vietnamese"
          },
          {
            "prompt": "Air Jordan product line is from",
            "target": "Nike",
            "before": "which company?",
            "after": "Nike. It is a line"
          },
          {
            "prompt": "Alois Riegl's life ended in",
            "target": "Vienna",
            "before": "1905.",
            "after": "Vienna in 190"
          }
        ]
      },
      {
        "key": "corrupted",
        "title": "Corrupted: right at 0-shot, wrong after the rotation",
        "count": 20,
        "rows": [
          {
            "prompt": "Nymphenburg Porcelain Manufactory is based in",
            "target": "Munich",
            "before": "Munich, Germany. It was",
            "after": "Germany. It was founded in"
          },
          {
            "prompt": "Llandaff Cathedral, in",
            "target": "Cardiff",
            "before": "Cardiff, Wales, is the",
            "after": "Wales, is a fine example"
          }
        ]
      }
    ]
  },
  "readout": {
    "metrics": [
      {
        "label": "Linear CKA",
        "before": 0.729,
        "after": 0.844
      },
      {
        "label": "Procrustes R²",
        "before": 0.583,
        "after": 0.717
      },
      {
        "label": "Mutual k-NN@10",
        "before": 0.392,
        "after": 0.491
      }
    ],
    "controlMin": -0.066,
    "controlMax": 0.025
  },
  "rank": {
    "ks": [
      "0",
      "2",
      "4",
      "8",
      "16",
      "32",
      "64",
      "128",
      "256",
      "512",
      "full"
    ],
    "series": [
      {
        "key": "qwen",
        "name": "Qwen",
        "acc": [
          25.2,
          25.2,
          24.9,
          24.8,
          25.1,
          26.2,
          28.0,
          29.1,
          29.9,
          31.2,
          36.8
        ],
        "share": [
          43.68932025800474,
          43.68932025800474,
          42.233009575022095,
          41.74757268069456,
          43.20388336367721,
          48.543689201280195,
          57.28155329917601,
          62.62135913677902,
          66.50485429139937,
          72.81553391765746,
          100.0
        ],
        "corrupted": [
          1.5,
          1.5,
          1.5,
          1.5,
          2.2,
          1.9,
          1.9,
          2.2,
          1.9,
          3.1,
          4.0
        ]
      },
      {
        "key": "falcon",
        "name": "Falcon",
        "acc": [
          21.2,
          21.2,
          21.2,
          21.2,
          21.5,
          21.5,
          22.8,
          23.5,
          23.7,
          25.8,
          28.3
        ],
        "share": [
          44.531249483406995,
          44.531249483406995,
          44.531249483406995,
          44.531249483406995,
          46.874999505234875,
          46.874999505234875,
          57.03124959982233,
          62.49999965075402,
          64.06249966530594,
          80.46874981810106,
          100.0
        ],
        "corrupted": [
          1.3,
          1.3,
          1.6,
          1.3,
          1.0,
          2.3,
          1.3,
          3.5,
          3.2,
          3.5,
          7.7
        ]
      },
      {
        "key": "olmo",
        "name": "OLMo",
        "acc": [
          27.4,
          27.5,
          27.6,
          27.3,
          28.1,
          29.3,
          30.5,
          32.9,
          33.9,
          35.0,
          39.3
        ],
        "share": [
          38.659793814432994,
          39.17525773195877,
          39.69072164948456,
          38.14432989690723,
          42.268041237113415,
          48.4536082474227,
          54.63917525773198,
          67.01030927835052,
          72.16494845360826,
          77.83505154639177,
          100.0
        ],
        "corrupted": [
          1.5,
          1.5,
          2.0,
          2.0,
          2.8,
          4.3,
          5.5,
          5.5,
          5.5,
          5.3,
          8.8
        ]
      },
      {
        "key": "instruct",
        "name": "Qwen-Instruct (chat)",
        "acc": [
          43.1,
          43.1,
          43.1,
          43.3,
          43.2,
          44.2,
          45.2,
          44.7,
          44.9,
          44.4,
          43.3
        ],
        "share": [
          94.73684210526326,
          94.73684210526326,
          94.73684210526326,
          100.0,
          97.36842105263173,
          123.68421052631595,
          150.00000000000017,
          136.8421052631581,
          142.1052631578948,
          128.9473684210527,
          100.0
        ],
        "corrupted": [
          5.7,
          5.8,
          5.8,
          5.6,
          5.9,
          5.3,
          4.9,
          5.4,
          5.8,
          6.1,
          7.3
        ]
      }
    ]
  },
  "mlp": {
    "layers": [
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27
    ],
    "attn": [
      -2.23,
      -4.95,
      1.9800000000000002,
      1.9800000000000002,
      -0.9900000000000001,
      -1.24,
      -1.24,
      -4.95,
      3.47
    ],
    "mlp": [
      26.979999999999997,
      24.26,
      24.5,
      31.44,
      19.06,
      16.580000000000002,
      14.85,
      2.7199999999999998,
      1.73
    ],
    "allMlp": 94.31,
    "allAttn": 4.95
  }
}
