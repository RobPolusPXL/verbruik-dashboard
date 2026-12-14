// Officiële distributienettarieven per netbeheerder en kalenderjaar, inclusief 6% btw.
// Bron: Vlaamse Nutsregulator (Excel per jaar). Automatisch bijgewerkt door scripts/nettarieven.py; niet met de hand aanpassen.
// stroom: afname c€/kWh, capaciteit EUR/kW/jaar, databeheer EUR/jaar (digitale meter).
// gas: per tariefcategorie distributie c€/kWh (incl. ODV, pensioenlasten, retributies), vast EUR/jaar, databeheer EUR/jaar.
export const NETTARIEVEN = {
 "gas": {
  "Fluvius Antwerpen": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.097136,
     "vast": 14.24
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.870122,
     "vast": 75.6
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.256411,
     "vast": 15.68
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 0.905685,
     "vast": 83.22
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.217584,
     "vast": 15.2
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.908038,
     "vast": 80.69
    }
   }
  },
  "Fluvius Halle-Vilvoorde": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.240692,
     "vast": 15.48
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.906703,
     "vast": 82.19
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.495781,
     "vast": 17.59
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 0.980256,
     "vast": 93.38
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.30267,
     "vast": 16.06
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.918649,
     "vast": 85.28
    }
   }
  },
  "Fluvius Imewo": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.453688,
     "vast": 17.01
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.987613,
     "vast": 90.33
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.62774,
     "vast": 18.61
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 1.023992,
     "vast": 98.81
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.567013,
     "vast": 18.07
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 1.009374,
     "vast": 95.97
    }
   }
  },
  "Fluvius Kempen": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.123774,
     "vast": 14.7
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.856406,
     "vast": 78.09
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.274887,
     "vast": 16.16
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 0.881856,
     "vast": 85.83
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.164531,
     "vast": 15.03
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.869115,
     "vast": 79.82
    }
   }
  },
  "Fluvius Limburg": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.085306,
     "vast": 13.32
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.937538,
     "vast": 70.72
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.240268,
     "vast": 14.59
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 0.982927,
     "vast": 77.46
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.192451,
     "vast": 13.95
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.990782,
     "vast": 74.04
    }
   }
  },
  "Fluvius Midden-Vlaanderen": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.133483,
     "vast": 14.65
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.871097,
     "vast": 77.78
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.31716,
     "vast": 16.33
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 0.909883,
     "vast": 86.71
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.239833,
     "vast": 15.43
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.909448,
     "vast": 81.97
    }
   }
  },
  "Fluvius West": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.481799,
     "vast": 17.15
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 1.003884,
     "vast": 91.06
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.694594,
     "vast": 19.03
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 1.054997,
     "vast": 101.02
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.432149,
     "vast": 17.1
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.95895,
     "vast": 90.77
    }
   }
  },
  "Fluvius Zenne-Dijle": {
   "2025": {
    "T1": {
     "databeheer": 18.56,
     "distributie": 2.391212,
     "vast": 16.66
    },
    "T2": {
     "databeheer": 18.56,
     "distributie": 0.955548,
     "vast": 88.46
    }
   },
   "2026": {
    "T1": {
     "databeheer": 18.92,
     "distributie": 2.602523,
     "vast": 18.4
    },
    "T2": {
     "databeheer": 18.92,
     "distributie": 1.016487,
     "vast": 97.72
    }
   },
   "2027": {
    "T1": {
     "databeheer": 19.59,
     "distributie": 2.41291,
     "vast": 16.88
    },
    "T2": {
     "databeheer": 19.59,
     "distributie": 0.959035,
     "vast": 89.58
    }
   }
  }
 },
 "stroom": {
  "Fluvius Antwerpen": {
   "2025": {
    "afname": 5.99008,
    "capaciteit": 53.25652,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 5.35329,
    "capaciteit": 52.367876,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 5.68046,
    "capaciteit": 57.096919,
    "databeheer": 19.59
   }
  },
  "Fluvius Halle-Vilvoorde": {
   "2025": {
    "afname": 6.20395,
    "capaciteit": 59.55557,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 5.63676,
    "capaciteit": 59.405469,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 5.90015,
    "capaciteit": 63.356634,
    "databeheer": 19.59
   }
  },
  "Fluvius Imewo": {
   "2025": {
    "afname": 6.24373,
    "capaciteit": 56.436732,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 5.54236,
    "capaciteit": 57.453041,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 5.87602,
    "capaciteit": 61.015548,
    "databeheer": 19.59
   }
  },
  "Fluvius Kempen": {
   "2025": {
    "afname": 6.43857,
    "capaciteit": 56.29872,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 6.33708,
    "capaciteit": 59.579405,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 6.85156,
    "capaciteit": 64.919191,
    "databeheer": 19.59
   }
  },
  "Fluvius Limburg": {
   "2025": {
    "afname": 6.7974,
    "capaciteit": 51.805698,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 5.75257,
    "capaciteit": 51.989755,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 6.24545,
    "capaciteit": 57.458759,
    "databeheer": 19.59
   }
  },
  "Fluvius Midden-Vlaanderen": {
   "2025": {
    "afname": 5.60719,
    "capaciteit": 51.985156,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 5.27945,
    "capaciteit": 53.131421,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 6.01157,
    "capaciteit": 59.021939,
    "databeheer": 19.59
   }
  },
  "Fluvius West": {
   "2025": {
    "afname": 7.46648,
    "capaciteit": 60.348344,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 6.69853,
    "capaciteit": 60.525547,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 7.21534,
    "capaciteit": 66.201222,
    "databeheer": 19.59
   }
  },
  "Fluvius Zenne-Dijle": {
   "2025": {
    "afname": 6.42466,
    "capaciteit": 59.14747,
    "databeheer": 18.56
   },
   "2026": {
    "afname": 5.87156,
    "capaciteit": 59.490235,
    "databeheer": 18.92
   },
   "2027": {
    "afname": 6.20375,
    "capaciteit": 62.391093,
    "databeheer": 19.59
   }
  }
 }
};
