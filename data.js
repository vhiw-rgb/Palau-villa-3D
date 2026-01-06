var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama1a",
      "name": "Panorama1a",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7460078708628011,
          "pitch": 0.11686191285715708,
          "rotation": 0,
          "target": "2-panorama2a"
        },
        {
          "yaw": 0.2647964752940535,
          "pitch": 2.785714769970582e-9,
          "rotation": 0,
          "target": "1-panorama5a"
        },
        {
          "yaw": 0.4014971512160983,
          "pitch": 0.06700676592459764,
          "rotation": 0,
          "target": "3-panorama3a"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-panorama5a",
      "name": "Panorama5a",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4597918708523441,
          "pitch": -0.015918340644610396,
          "rotation": 0,
          "target": "0-panorama1a"
        },
        {
          "yaw": -0.6930624768565821,
          "pitch": 0.02391125926874338,
          "rotation": 0,
          "target": "2-panorama2a"
        },
        {
          "yaw": -0.5998656778562879,
          "pitch": 0.17239572919564772,
          "rotation": 0,
          "target": "3-panorama3a"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-panorama2a",
      "name": "Panorama2a",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.44758790900592,
          "pitch": 0.24140731244659897,
          "rotation": 0,
          "target": "0-panorama1a"
        },
        {
          "yaw": 0.02286534289983244,
          "pitch": 0.33760295064853096,
          "rotation": 0,
          "target": "1-panorama5a"
        },
        {
          "yaw": 0.25692491481518687,
          "pitch": 0.019529857169427345,
          "rotation": 0,
          "target": "1-panorama5a"
        },
        {
          "yaw": 0.6494805802905699,
          "pitch": 0.16697562839032187,
          "rotation": 0,
          "target": "3-panorama3a"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-panorama3a",
      "name": "Panorama3a",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3174459086840251,
        "pitch": 0.06053743038749104,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6995974866528698,
          "pitch": 0.02887436815925426,
          "rotation": 0,
          "target": "1-panorama5a"
        },
        {
          "yaw": -1.8593875225986736,
          "pitch": 0.03284659696241121,
          "rotation": 0,
          "target": "0-panorama1a"
        },
        {
          "yaw": -1.989212914484849,
          "pitch": 0.3456364085880512,
          "rotation": 0,
          "target": "2-panorama2a"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
