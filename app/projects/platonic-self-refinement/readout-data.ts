/* Generated from platonic-key-denoising/state_cloud_export/qwen25_7b_layer_readout_examples.json
 * (Qwen2.5-7B, 4-fold unseen-relation maps; 3-shot prompt rebuilt with a seeded sampler). */

export type Readout = { top: [string, number][]; target_p: number; correct: boolean }

export type ReadoutExample = {
  prompt: string
  target: string
  relation_id: string
  zero_shot: Readout
  icl_3shot: Readout
  layers: Record<string, { rotated: Readout; mean_shift: Readout }>
}

export const readoutData: { layers: number[]; examples: ReadoutExample[] } = {
 "layers": [
  12,
  15,
  18,
  20,
  23
 ],
 "examples": [
  {
   "prompt": "Ho Chi Minh holds a citizenship from",
   "target": "Vietnam",
   "relation_id": "P27",
   "zero_shot": {
    "top": [
     [
      " which",
      0.2034
     ],
     [
      " the",
      0.1313
     ],
     [
      " what",
      0.0848
     ],
     [
      " Vietnam",
      0.0514
     ],
     [
      " a",
      0.0454
     ],
     [
      " France",
      0.0208
     ]
    ],
    "target_p": 0.0514,
    "correct": false
   },
   "icl_3shot": {
    "top": [
     [
      " Vietnam",
      0.4357
     ],
     [
      " France",
      0.1816
     ],
     [
      " the",
      0.052
     ],
     [
      " North",
      0.0405
     ],
     [
      " South",
      0.0381
     ],
     [
      " Germany",
      0.0279
     ]
    ],
    "target_p": 0.4357,
    "correct": true
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " the",
        0.1985
       ],
       [
        " Vietnam",
        0.1281
       ],
       [
        " which",
        0.0937
       ],
       [
        " what",
        0.0443
       ],
       [
        " France",
        0.0286
       ],
       [
        " North",
        0.0252
       ]
      ],
      "target_p": 0.1281,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " the",
        0.1686
       ],
       [
        " which",
        0.1488
       ],
       [
        " Vietnam",
        0.0796
       ],
       [
        " what",
        0.0796
       ],
       [
        " France",
        0.0426
       ],
       [
        " a",
        0.0259
       ]
      ],
      "target_p": 0.0796,
      "correct": false
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " the",
        0.1639
       ],
       [
        " Vietnam",
        0.1058
       ],
       [
        " which",
        0.0603
       ],
       [
        " what",
        0.0469
       ],
       [
        " France",
        0.0366
       ],
       [
        " United",
        0.0323
       ]
      ],
      "target_p": 0.1058,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " which",
        0.1391
       ],
       [
        " the",
        0.1391
       ],
       [
        " what",
        0.0956
       ],
       [
        " Vietnam",
        0.0898
       ],
       [
        " France",
        0.0424
       ],
       [
        " North",
        0.0274
       ]
      ],
      "target_p": 0.0898,
      "correct": false
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Vietnam",
        0.1297
       ],
       [
        " the",
        0.1218
       ],
       [
        " North",
        0.0613
       ],
       [
        " France",
        0.0421
       ],
       [
        " United",
        0.0255
       ],
       [
        " South",
        0.024
       ]
      ],
      "target_p": 0.1297,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " the",
        0.1431
       ],
       [
        " Vietnam",
        0.1114
       ],
       [
        " which",
        0.0983
       ],
       [
        " what",
        0.0596
       ],
       [
        " France",
        0.056
       ],
       [
        " North",
        0.0265
       ]
      ],
      "target_p": 0.1114,
      "correct": false
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Vietnam",
        0.3232
       ],
       [
        " the",
        0.0986
       ],
       [
        " France",
        0.0636
       ],
       [
        " North",
        0.0528
       ],
       [
        " United",
        0.0265
       ],
       [
        " South",
        0.0249
       ]
      ],
      "target_p": 0.3232,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " which",
        0.1159
       ],
       [
        " the",
        0.1089
       ],
       [
        " Vietnam",
        0.1023
       ],
       [
        " what",
        0.066
       ],
       [
        " France",
        0.0547
       ],
       [
        " United",
        0.0228
       ]
      ],
      "target_p": 0.1023,
      "correct": false
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Vietnam",
        0.3225
       ],
       [
        " France",
        0.0924
       ],
       [
        " the",
        0.0495
       ],
       [
        " North",
        0.0385
       ],
       [
        " United",
        0.0265
       ],
       [
        " H",
        0.0249
       ]
      ],
      "target_p": 0.3225,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Vietnam",
        0.1506
       ],
       [
        " which",
        0.1415
       ],
       [
        " the",
        0.0913
       ],
       [
        " France",
        0.0711
       ],
       [
        " what",
        0.0628
       ],
       [
        " Australia",
        0.0204
       ]
      ],
      "target_p": 0.1506,
      "correct": true
     }
    }
   }
  },
  {
   "prompt": "Air Jordan product line is from",
   "target": "Nike",
   "relation_id": "P127",
   "zero_shot": {
    "top": [
     [
      " which",
      0.3096
     ],
     [
      " Nike",
      0.1291
     ],
     [
      " the",
      0.1139
     ],
     [
      " ____",
      0.0538
     ],
     [
      " what",
      0.0394
     ],
     [
      " a",
      0.037
     ]
    ],
    "target_p": 0.1291,
    "correct": false
   },
   "icl_3shot": {
    "top": [
     [
      " the",
      0.173
     ],
     [
      " Nike",
      0.1626
     ],
     [
      " USA",
      0.1626
     ],
     [
      " United",
      0.0926
     ],
     [
      " America",
      0.0926
     ],
     [
      " Jordan",
      0.0721
     ]
    ],
    "target_p": 0.1626,
    "correct": false
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " which",
        0.2479
       ],
       [
        " Nike",
        0.1601
       ],
       [
        " the",
        0.0857
       ],
       [
        " ____",
        0.0589
       ],
       [
        " what",
        0.0357
       ],
       [
        " __",
        0.0296
       ]
      ],
      "target_p": 0.1601,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " which",
        0.254
       ],
       [
        " Nike",
        0.1859
       ],
       [
        " the",
        0.0935
       ],
       [
        " ____",
        0.0567
       ],
       [
        " what",
        0.0366
       ],
       [
        " __",
        0.0323
       ]
      ],
      "target_p": 0.1859,
      "correct": false
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " Nike",
        0.2293
       ],
       [
        " which",
        0.1786
       ],
       [
        " the",
        0.0617
       ],
       [
        " Jordan",
        0.0481
       ],
       [
        " ____",
        0.0451
       ],
       [
        " what",
        0.031
       ]
      ],
      "target_p": 0.2293,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " which",
        0.248
       ],
       [
        " Nike",
        0.2056
       ],
       [
        " the",
        0.0711
       ],
       [
        " ____",
        0.0459
       ],
       [
        " what",
        0.0405
       ],
       [
        " __",
        0.0315
       ]
      ],
      "target_p": 0.2056,
      "correct": false
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Nike",
        0.5262
       ],
       [
        " Jordan",
        0.0859
       ],
       [
        " the",
        0.0555
       ],
       [
        " Air",
        0.046
       ],
       [
        " which",
        0.0246
       ],
       [
        " NI",
        0.0149
       ]
      ],
      "target_p": 0.5262,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Nike",
        0.3353
       ],
       [
        " which",
        0.1795
       ],
       [
        " the",
        0.0514
       ],
       [
        " Jordan",
        0.0376
       ],
       [
        " what",
        0.0376
       ],
       [
        " ____",
        0.0228
       ]
      ],
      "target_p": 0.3353,
      "correct": true
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Nike",
        0.3964
       ],
       [
        " the",
        0.1287
       ],
       [
        " Jordan",
        0.0647
       ],
       [
        " USA",
        0.0608
       ],
       [
        " which",
        0.0325
       ],
       [
        " America",
        0.0325
       ]
      ],
      "target_p": 0.3964,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Nike",
        0.2665
       ],
       [
        " which",
        0.2352
       ],
       [
        " the",
        0.0764
       ],
       [
        " what",
        0.0435
       ],
       [
        " Jordan",
        0.0299
       ],
       [
        "?\\n",
        0.0264
       ]
      ],
      "target_p": 0.2665,
      "correct": true
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Nike",
        0.4975
       ],
       [
        " the",
        0.0865
       ],
       [
        " which",
        0.0435
       ],
       [
        " USA",
        0.0264
       ],
       [
        " a",
        0.0233
       ],
       [
        " America",
        0.017
       ]
      ],
      "target_p": 0.4975,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " which",
        0.2968
       ],
       [
        " Nike",
        0.2619
       ],
       [
        " the",
        0.0705
       ],
       [
        " Jordan",
        0.0333
       ],
       [
        " what",
        0.0333
       ],
       [
        " a",
        0.0215
       ]
      ],
      "target_p": 0.2619,
      "correct": false
     }
    }
   }
  },
  {
   "prompt": "Tage Erlander worked in the city of",
   "target": "Stockholm",
   "relation_id": "P937",
   "zero_shot": {
    "top": [
     [
      " Lund",
      0.11
     ],
     [
      " U",
      0.0756
     ],
     [
      " V",
      0.0667
     ],
     [
      " Go",
      0.0553
     ],
     [
      " M",
      0.0553
     ],
     [
      " Stockholm",
      0.0553
     ]
    ],
    "target_p": 0.0553,
    "correct": false
   },
   "icl_3shot": {
    "top": [
     [
      " Stockholm",
      0.3442
     ],
     [
      " U",
      0.1266
     ],
     [
      " Lund",
      0.087
     ],
     [
      " Go",
      0.0637
     ],
     [
      " M",
      0.0363
     ],
     [
      " Gö",
      0.0249
     ]
    ],
    "target_p": 0.3442,
    "correct": true
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " Lund",
        0.0988
       ],
       [
        " U",
        0.0872
       ],
       [
        " Stockholm",
        0.0723
       ],
       [
        " M",
        0.0497
       ],
       [
        " V",
        0.0497
       ],
       [
        " Go",
        0.0412
       ]
      ],
      "target_p": 0.0723,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Lund",
        0.0942
       ],
       [
        " U",
        0.0781
       ],
       [
        " Stockholm",
        0.0734
       ],
       [
        " V",
        0.0648
       ],
       [
        " M",
        0.0537
       ],
       [
        " Go",
        0.0504
       ]
      ],
      "target_p": 0.0734,
      "correct": false
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " Stockholm",
        0.1826
       ],
       [
        " U",
        0.0862
       ],
       [
        " Lund",
        0.0715
       ],
       [
        " M",
        0.0715
       ],
       [
        " Go",
        0.0631
       ],
       [
        " V",
        0.0383
       ]
      ],
      "target_p": 0.1826,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Stockholm",
        0.1177
       ],
       [
        " Lund",
        0.0809
       ],
       [
        " U",
        0.0809
       ],
       [
        " V",
        0.0671
       ],
       [
        " M",
        0.0592
       ],
       [
        " H",
        0.0491
       ]
      ],
      "target_p": 0.1177,
      "correct": true
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Stockholm",
        0.3862
       ],
       [
        " U",
        0.0917
       ],
       [
        " Go",
        0.0671
       ],
       [
        " Lund",
        0.0523
       ],
       [
        " M",
        0.0433
       ],
       [
        " Gö",
        0.0247
       ]
      ],
      "target_p": 0.3862,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Stockholm",
        0.1691
       ],
       [
        " Lund",
        0.1162
       ],
       [
        " U",
        0.1026
       ],
       [
        " M",
        0.0622
       ],
       [
        " V",
        0.0549
       ],
       [
        " Go",
        0.0549
       ]
      ],
      "target_p": 0.1691,
      "correct": true
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Sweden",
        0.4259
       ],
       [
        " Stockholm",
        0.1775
       ],
       [
        " Denmark",
        0.0422
       ],
       [
        " Copenhagen",
        0.0309
       ],
       [
        " Lund",
        0.029
       ],
       [
        " Go",
        0.0256
       ]
      ],
      "target_p": 0.1775,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Stockholm",
        0.1665
       ],
       [
        " Lund",
        0.1218
       ],
       [
        " U",
        0.1218
       ],
       [
        " M",
        0.0837
       ],
       [
        " Go",
        0.0694
       ],
       [
        " V",
        0.0508
       ]
      ],
      "target_p": 0.1665,
      "correct": true
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Sweden",
        0.4515
       ],
       [
        " Stockholm",
        0.1072
       ],
       [
        " Lund",
        0.0574
       ],
       [
        " Go",
        0.0476
       ],
       [
        " U",
        0.042
       ],
       [
        " M",
        0.0327
       ]
      ],
      "target_p": 0.1072,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " U",
        0.108
       ],
       [
        " Stockholm",
        0.108
       ],
       [
        " Lund",
        0.0895
       ],
       [
        " M",
        0.079
       ],
       [
        " Go",
        0.0697
       ],
       [
        " V",
        0.0615
       ]
      ],
      "target_p": 0.108,
      "correct": false
     }
    }
   }
  },
  {
   "prompt": "Fiat Regata, developed by",
   "target": "Fiat",
   "relation_id": "P176",
   "zero_shot": {
    "top": [
     [
      " Pin",
      0.1269
     ],
     [
      " the",
      0.112
     ],
     [
      " Fiat",
      0.0929
     ],
     [
      " Bert",
      0.0563
     ],
     [
      " Gi",
      0.0364
     ],
     [
      " Italian",
      0.0321
     ]
    ],
    "target_p": 0.0929,
    "correct": false
   },
   "icl_3shot": {
    "top": [
     [
      " Fiat",
      0.8681
     ],
     [
      " FI",
      0.049
     ],
     [
      " Italian",
      0.0103
     ],
     [
      " Al",
      0.0091
     ],
     [
      " L",
      0.0075
     ],
     [
      " Ferrari",
      0.0071
     ]
    ],
    "target_p": 0.8681,
    "correct": true
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " Fiat",
        0.1732
       ],
       [
        " the",
        0.1119
       ],
       [
        " Pin",
        0.0927
       ],
       [
        " Italian",
        0.0637
       ],
       [
        " Gi",
        0.032
       ],
       [
        " L",
        0.0266
       ]
      ],
      "target_p": 0.1732,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Pin",
        0.1326
       ],
       [
        " Fiat",
        0.0912
       ],
       [
        " the",
        0.0912
       ],
       [
        " Bert",
        0.0589
       ],
       [
        " Gi",
        0.0431
       ],
       [
        " Italian",
        0.0315
       ]
      ],
      "target_p": 0.0912,
      "correct": false
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " Fiat",
        0.1654
       ],
       [
        " Pin",
        0.1137
       ],
       [
        " the",
        0.0832
       ],
       [
        " Bert",
        0.0326
       ],
       [
        " L",
        0.0306
       ],
       [
        " Italian",
        0.0306
       ]
      ],
      "target_p": 0.1654,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Fiat",
        0.1292
       ],
       [
        " Pin",
        0.1214
       ],
       [
        " the",
        0.0784
       ],
       [
        " Bert",
        0.0692
       ],
       [
        " Gi",
        0.0447
       ],
       [
        " L",
        0.0307
       ]
      ],
      "target_p": 0.1292,
      "correct": true
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Fiat",
        0.394
       ],
       [
        " Al",
        0.0936
       ],
       [
        " L",
        0.0604
       ],
       [
        " the",
        0.0344
       ],
       [
        " FI",
        0.0237
       ],
       [
        " Pin",
        0.0196
       ]
      ],
      "target_p": 0.394,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Fiat",
        0.1784
       ],
       [
        " Pin",
        0.1017
       ],
       [
        " L",
        0.0792
       ],
       [
        " Al",
        0.0579
       ],
       [
        " Bert",
        0.048
       ],
       [
        " the",
        0.0451
       ]
      ],
      "target_p": 0.1784,
      "correct": true
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Fiat",
        0.4096
       ],
       [
        " Al",
        0.0669
       ],
       [
        " the",
        0.0381
       ],
       [
        " Italy",
        0.0297
       ],
       [
        " FI",
        0.0279
       ],
       [
        " L",
        0.0262
       ]
      ],
      "target_p": 0.4096,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Fiat",
        0.2397
       ],
       [
        " Pin",
        0.0882
       ],
       [
        " L",
        0.0535
       ],
       [
        " Italian",
        0.0472
       ],
       [
        " Bert",
        0.0472
       ],
       [
        " Al",
        0.0345
       ]
      ],
      "target_p": 0.2397,
      "correct": true
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Fiat",
        0.4354
       ],
       [
        " Al",
        0.0668
       ],
       [
        " L",
        0.0488
       ],
       [
        " the",
        0.0405
       ],
       [
        " Italian",
        0.0231
       ],
       [
        " Pin",
        0.0231
       ]
      ],
      "target_p": 0.4354,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Fiat",
        0.1884
       ],
       [
        " Pin",
        0.1295
       ],
       [
        " Italian",
        0.0947
       ],
       [
        " Bert",
        0.0395
       ],
       [
        " Gi",
        0.0371
       ],
       [
        " L",
        0.0349
       ]
      ],
      "target_p": 0.1884,
      "correct": true
     }
    }
   }
  },
  {
   "prompt": "Alois Riegl's life ended in",
   "target": "Vienna",
   "relation_id": "P20",
   "zero_shot": {
    "top": [
     [
      " ",
      0.3616
     ],
     [
      " a",
      0.0914
     ],
     [
      " Vienna",
      0.0859
     ],
     [
      " the",
      0.0758
     ],
     [
      " tragedy",
      0.0628
     ],
     [
      " obs",
      0.014
     ]
    ],
    "target_p": 0.0859,
    "correct": false
   },
   "icl_3shot": {
    "top": [
     [
      " Vienna",
      0.8309
     ],
     [
      " Prague",
      0.0208
     ],
     [
      " Graz",
      0.0172
     ],
     [
      " Austria",
      0.0152
     ],
     [
      " In",
      0.0098
     ],
     [
      " Munich",
      0.0072
     ]
    ],
    "target_p": 0.8309,
    "correct": true
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " ",
        0.4372
       ],
       [
        " Vienna",
        0.1333
       ],
       [
        " the",
        0.076
       ],
       [
        " a",
        0.0556
       ],
       [
        " tragedy",
        0.0132
       ],
       [
        " Austria",
        0.0132
       ]
      ],
      "target_p": 0.1333,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " ",
        0.3662
       ],
       [
        " Vienna",
        0.1049
       ],
       [
        " a",
        0.087
       ],
       [
        " the",
        0.0721
       ],
       [
        " tragedy",
        0.0411
       ],
       [
        " his",
        0.0142
       ]
      ],
      "target_p": 0.1049,
      "correct": false
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " ",
        0.453
       ],
       [
        " Vienna",
        0.1667
       ],
       [
        " the",
        0.0838
       ],
       [
        " a",
        0.0396
       ],
       [
        " Austria",
        0.0212
       ],
       [
        " his",
        0.0129
       ]
      ],
      "target_p": 0.1667,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " ",
        0.3572
       ],
       [
        " Vienna",
        0.0903
       ],
       [
        " a",
        0.0903
       ],
       [
        " the",
        0.0661
       ],
       [
        " tragedy",
        0.0427
       ],
       [
        " an",
        0.0138
       ]
      ],
      "target_p": 0.0903,
      "correct": false
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Vienna",
        0.3971
       ],
       [
        " ",
        0.273
       ],
       [
        " Austria",
        0.0572
       ],
       [
        " the",
        0.0393
       ],
       [
        " a",
        0.0174
       ],
       [
        " his",
        0.0106
       ]
      ],
      "target_p": 0.3971,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " ",
        0.399
       ],
       [
        " Vienna",
        0.1009
       ],
       [
        " a",
        0.0738
       ],
       [
        " the",
        0.0507
       ],
       [
        " tragedy",
        0.0477
       ],
       [
        " his",
        0.0145
       ]
      ],
      "target_p": 0.1009,
      "correct": false
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Vienna",
        0.5166
       ],
       [
        " Austria",
        0.148
       ],
       [
        " ",
        0.0843
       ],
       [
        " the",
        0.0242
       ],
       [
        " Germany",
        0.0156
       ],
       [
        " Munich",
        0.0156
       ]
      ],
      "target_p": 0.5166,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " ",
        0.3931
       ],
       [
        " Vienna",
        0.1276
       ],
       [
        " tragedy",
        0.05
       ],
       [
        " a",
        0.05
       ],
       [
        " the",
        0.0389
       ],
       [
        " Austria",
        0.0303
       ]
      ],
      "target_p": 0.1276,
      "correct": false
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Vienna",
        0.4318
       ],
       [
        " Austria",
        0.1026
       ],
       [
        " ",
        0.085
       ],
       [
        " the",
        0.0516
       ],
       [
        " Germany",
        0.0294
       ],
       [
        " Berlin",
        0.0276
       ]
      ],
      "target_p": 0.4318,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " ",
        0.3558
       ],
       [
        " Vienna",
        0.1681
       ],
       [
        " Austria",
        0.0546
       ],
       [
        " tragedy",
        0.0546
       ],
       [
        " a",
        0.0425
       ],
       [
        " the",
        0.0352
       ]
      ],
      "target_p": 0.1681,
      "correct": false
     }
    }
   }
  },
  {
   "prompt": "Fritz Graebner worked in the city of",
   "target": "Berlin",
   "relation_id": "P937",
   "zero_shot": {
    "top": [
     [
      " Vienna",
      0.0444
     ],
     [
      " Berlin",
      0.0325
     ],
     [
      " B",
      0.0269
     ],
     [
      " Munich",
      0.0238
     ],
     [
      " Leipzig",
      0.021
     ],
     [
      " N",
      0.0197
     ]
    ],
    "target_p": 0.0325,
    "correct": false
   },
   "icl_3shot": {
    "top": [
     [
      " Berlin",
      0.1958
     ],
     [
      " Vienna",
      0.1116
     ],
     [
      " Munich",
      0.072
     ],
     [
      " Toronto",
      0.0282
     ],
     [
      " B",
      0.0234
     ],
     [
      " Frankfurt",
      0.022
     ]
    ],
    "target_p": 0.1958,
    "correct": true
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " Berlin",
        0.0522
       ],
       [
        " Vienna",
        0.046
       ],
       [
        " Munich",
        0.0279
       ],
       [
        " Leipzig",
        0.0246
       ],
       [
        " B",
        0.0246
       ],
       [
        " N",
        0.0204
       ]
      ],
      "target_p": 0.0522,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Berlin",
        0.0454
       ],
       [
        " Vienna",
        0.0454
       ],
       [
        " B",
        0.0312
       ],
       [
        " Munich",
        0.0275
       ],
       [
        " Leipzig",
        0.0259
       ],
       [
        " D",
        0.0202
       ]
      ],
      "target_p": 0.0454,
      "correct": true
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " Berlin",
        0.0827
       ],
       [
        " Vienna",
        0.0569
       ],
       [
        " Leipzig",
        0.0324
       ],
       [
        " Munich",
        0.0304
       ],
       [
        " B",
        0.0197
       ],
       [
        " Frankfurt",
        0.0185
       ]
      ],
      "target_p": 0.0827,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Berlin",
        0.0564
       ],
       [
        " Vienna",
        0.0564
       ],
       [
        " Leipzig",
        0.0322
       ],
       [
        " Munich",
        0.0322
       ],
       [
        " B",
        0.0302
       ],
       [
        " D",
        0.0221
       ]
      ],
      "target_p": 0.0564,
      "correct": true
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Berlin",
        0.1343
       ],
       [
        " Vienna",
        0.0815
       ],
       [
        " Munich",
        0.0596
       ],
       [
        " Leipzig",
        0.0219
       ],
       [
        " B",
        0.016
       ],
       [
        " Frankfurt",
        0.016
       ]
      ],
      "target_p": 0.1343,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Berlin",
        0.0634
       ],
       [
        " Vienna",
        0.0596
       ],
       [
        " Munich",
        0.0436
       ],
       [
        " Leipzig",
        0.0299
       ],
       [
        " B",
        0.0281
       ],
       [
        " D",
        0.0233
       ]
      ],
      "target_p": 0.0634,
      "correct": true
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Vienna",
        0.1254
       ],
       [
        " Berlin",
        0.104
       ],
       [
        " Germany",
        0.0715
       ],
       [
        " Munich",
        0.0523
       ],
       [
        " Austria",
        0.0232
       ],
       [
        " New",
        0.0159
       ]
      ],
      "target_p": 0.104,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Vienna",
        0.0888
       ],
       [
        " Berlin",
        0.0573
       ],
       [
        " Munich",
        0.0348
       ],
       [
        " Leipzig",
        0.0307
       ],
       [
        " B",
        0.0254
       ],
       [
        " Stuttgart",
        0.0211
       ]
      ],
      "target_p": 0.0573,
      "correct": false
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Vienna",
        0.0983
       ],
       [
        " Munich",
        0.0765
       ],
       [
        " Germany",
        0.0765
       ],
       [
        " Berlin",
        0.0765
       ],
       [
        " Austria",
        0.0282
       ],
       [
        " Leipzig",
        0.0282
       ]
      ],
      "target_p": 0.0765,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Berlin",
        0.0575
       ],
       [
        " Vienna",
        0.054
       ],
       [
        " Munich",
        0.0448
       ],
       [
        " Leipzig",
        0.0327
       ],
       [
        " B",
        0.0255
       ],
       [
        " W",
        0.024
       ]
      ],
      "target_p": 0.0575,
      "correct": true
     }
    }
   }
  },
  {
   "prompt": "Nymphenburg Porcelain Manufactory is based in",
   "target": "Munich",
   "relation_id": "P159",
   "zero_shot": {
    "top": [
     [
      " Munich",
      0.3016
     ],
     [
      " the",
      0.25
     ],
     [
      " N",
      0.0979
     ],
     [
      " Bav",
      0.0524
     ],
     [
      " which",
      0.0492
     ],
     [
      " Germany",
      0.0434
     ]
    ],
    "target_p": 0.3016,
    "correct": true
   },
   "icl_3shot": {
    "top": [
     [
      " Munich",
      0.6446
     ],
     [
      " Germany",
      0.1438
     ],
     [
      " N",
      0.0929
     ],
     [
      " Bav",
      0.0266
     ],
     [
      " the",
      0.0161
     ],
     [
      " M",
      0.0118
     ]
    ],
    "target_p": 0.6446,
    "correct": true
   },
   "layers": {
    "12": {
     "rotated": {
      "top": [
       [
        " Munich",
        0.2813
       ],
       [
        " the",
        0.1933
       ],
       [
        " N",
        0.1035
       ],
       [
        " which",
        0.0711
       ],
       [
        " Germany",
        0.0554
       ],
       [
        " Bav",
        0.0459
       ]
      ],
      "target_p": 0.2813,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Munich",
        0.316
       ],
       [
        " the",
        0.2172
       ],
       [
        " N",
        0.1092
       ],
       [
        " Germany",
        0.0549
       ],
       [
        " which",
        0.0516
       ],
       [
        " Bav",
        0.0485
       ]
      ],
      "target_p": 0.316,
      "correct": true
     }
    },
    "15": {
     "rotated": {
      "top": [
       [
        " the",
        0.1905
       ],
       [
        " Munich",
        0.1789
       ],
       [
        " N",
        0.1309
       ],
       [
        " Germany",
        0.0958
       ],
       [
        " which",
        0.0845
       ],
       [
        " Bav",
        0.0482
       ]
      ],
      "target_p": 0.1789,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Munich",
        0.298
       ],
       [
        " the",
        0.1698
       ],
       [
        " N",
        0.1242
       ],
       [
        " Germany",
        0.0753
       ],
       [
        " which",
        0.0665
       ],
       [
        " Bav",
        0.0625
       ]
      ],
      "target_p": 0.298,
      "correct": true
     }
    },
    "18": {
     "rotated": {
      "top": [
       [
        " Germany",
        0.324
       ],
       [
        " Bav",
        0.1846
       ],
       [
        " Munich",
        0.1629
       ],
       [
        " the",
        0.0819
       ],
       [
        " N",
        0.0529
       ],
       [
        " Für",
        0.0098
       ]
      ],
      "target_p": 0.1629,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Munich",
        0.2532
       ],
       [
        " Germany",
        0.2234
       ],
       [
        " Bav",
        0.1635
       ],
       [
        " the",
        0.1055
       ],
       [
        " N",
        0.064
       ],
       [
        " Für",
        0.0143
       ]
      ],
      "target_p": 0.2532,
      "correct": true
     }
    },
    "20": {
     "rotated": {
      "top": [
       [
        " Germany",
        0.4655
       ],
       [
        " Bav",
        0.1609
       ],
       [
        " Munich",
        0.1511
       ],
       [
        " N",
        0.0592
       ],
       [
        " the",
        0.0337
       ],
       [
        " a",
        0.0085
       ]
      ],
      "target_p": 0.1511,
      "correct": false
     },
     "mean_shift": {
      "top": [
       [
        " Munich",
        0.38
       ],
       [
        " Germany",
        0.1795
       ],
       [
        " Bav",
        0.1398
       ],
       [
        " N",
        0.1023
       ],
       [
        " the",
        0.0848
       ],
       [
        " Bad",
        0.0089
       ]
      ],
      "target_p": 0.38,
      "correct": true
     }
    },
    "23": {
     "rotated": {
      "top": [
       [
        " Munich",
        0.5285
       ],
       [
        " Germany",
        0.2829
       ],
       [
        " Bav",
        0.0593
       ],
       [
        " the",
        0.0298
       ],
       [
        " M",
        0.011
       ],
       [
        " N",
        0.0103
       ]
      ],
      "target_p": 0.5285,
      "correct": true
     },
     "mean_shift": {
      "top": [
       [
        " Munich",
        0.4975
       ],
       [
        " Germany",
        0.1615
       ],
       [
        " Bav",
        0.1339
       ],
       [
        " the",
        0.0812
       ],
       [
        " N",
        0.036
       ],
       [
        " M",
        0.0063
       ]
      ],
      "target_p": 0.4975,
      "correct": true
     }
    }
   }
  }
 ]
}
