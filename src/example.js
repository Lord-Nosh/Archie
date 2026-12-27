const original={
  "w": 500,
  "d": 370,
  "door": 90,
  "inset": 15,
  "wa": 236,
  "ww": 110,
  "sa": 95,
  "sw": 140,
  "ac": 86,
  "loft": 46,
  "eye": 118,
  "tvHeight": 85,
  "foot": 65
};
const inventory={
  "bed": [
    "Bed",
    150,
    205
  ],
  "tv": [
    "TV + stand",
    100,
    35
  ],
  "pc": [
    "PC desk",
    125,
    60
  ],
  "roll": [
    "Desk chair",
    64,
    64
  ],
  "sofa": [
    "Sofa",
    150,
    75
  ],
  "a": [
    "Armchair 1",
    64,
    70
  ],
  "b": [
    "Armchair 2",
    64,
    70
  ],
  "robe": [
    "Wardrobe",
    90,
    60
  ],
  "table": [
    "Storage table",
    155,
    47
  ],
  "stool": [
    "Stool",
    34,
    34
  ]
};
const ideas=[
  {
    "tab": "Bed first",
    "title": "TV opposite the bed",
    "lead": "Best for watching in bed",
    "summary": "The screen faces the center of the bed. The desk sits alongside the TV and the middle of the room stays open.",
    "moves": [
      "Place the headboard at the back left and center the TV at the other end of the room.",
      "Set the PC beside the TV with the wardrobe beyond the desk.",
      "Set the sofa along the back wall. Use the stool between the armchairs."
    ],
    "check": "Try your usual pillow height. Confirm the lower edge of the TV clears the footboard.",
    "coords": {
      "bed": [
        10,
        10,
        0
      ],
      "tv": [
        35,
        335,
        2
      ],
      "pc": [
        150,
        310,
        2
      ],
      "roll": [
        184,
        238,
        0
      ],
      "robe": [
        290,
        310,
        2
      ],
      "sofa": [
        180,
        10,
        0
      ],
      "a": [
        424,
        70,
        1
      ],
      "b": [
        424,
        195,
        1
      ],
      "table": [
        338,
        6,
        0
      ],
      "stool": [
        444,
        150,
        0
      ]
    }
  },
  {
    "tab": "Sofa first",
    "title": "A shared viewing area",
    "lead": "Best for movie night",
    "summary": "Keep the sofa across the room from the TV. The bed has a diagonal view of the screen.",
    "moves": [
      "Place the bed across the upper left corner. Keep one side open.",
      "Position the sofa on the back wall and the TV on the entrance wall.",
      "Keep the work chair to the right of the viewing line and away from the door."
    ],
    "check": "Measure the wall beside the doorway before lining up the desk, TV, chair and wardrobe.",
    "coords": {
      "bed": [
        10,
        10,
        3
      ],
      "tv": [
        159,
        335,
        2
      ],
      "pc": [
        264,
        310,
        2
      ],
      "roll": [
        301,
        239,
        0
      ],
      "sofa": [
        245,
        10,
        0
      ],
      "a": [
        93,
        294,
        2
      ],
      "b": [
        424,
        178,
        1
      ],
      "robe": [
        0,
        310,
        2
      ],
      "table": [
        453,
        5,
        1
      ],
      "stool": [
        15,
        174,
        0
      ]
    }
  },
  {
    "tab": "Corner desk",
    "title": "Work by the side wall",
    "lead": "Separate work and sleep",
    "summary": "Turn the workstation to the side wall for a distinct work area. The bed looks along the longer dimension of this example room.",
    "moves": [
      "Place the PC along the right wall near the storage table.",
      "Move the TV beside the desk while keeping the door clear.",
      "Place the bed in the lower left corner and put the sofa at the far end."
    ],
    "check": "Check cable lengths, the open door and the readability of the screen across the room.",
    "coords": {
      "bed": [
        5,
        215,
        3
      ],
      "tv": [
        465,
        170,
        1
      ],
      "pc": [
        440,
        27,
        1
      ],
      "roll": [
        370,
        66,
        3
      ],
      "sofa": [
        115,
        10,
        0
      ],
      "a": [
        223,
        290,
        2
      ],
      "b": [
        310,
        290,
        2
      ],
      "robe": [
        8,
        0,
        0
      ],
      "table": [
        279,
        5,
        0
      ],
      "stool": [
        15,
        159,
        0
      ]
    }
  },
  {
    "tab": "Current",
    "title": "Fictional starting layout",
    "lead": "Example only",
    "summary": "This fictional plan demonstrates the controls. Replace the room, furniture and notes using your own video.",
    "moves": [
      "Use your video to locate every opening and fixed feature.",
      "Check each piece of furniture and its orientation in more than one frame.",
      "Use measured dimensions where possible and label estimates."
    ],
    "check": "Review all four arrangements after changing the example measurements.",
    "coords": {
      "bed": [
        25,
        6,
        3
      ],
      "tv": [
        128,
        335,
        2
      ],
      "pc": [
        240,
        310,
        2
      ],
      "roll": [
        255,
        225,
        0
      ],
      "sofa": [
        266,
        9,
        0
      ],
      "a": [
        250,
        104,
        0
      ],
      "b": [
        414,
        158,
        1
      ],
      "robe": [
        15,
        310,
        2
      ],
      "table": [
        453,
        2,
        1
      ],
      "stool": [
        56,
        169,
        0
      ]
    }
  }
];
