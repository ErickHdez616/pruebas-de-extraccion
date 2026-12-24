const RESULTS = {
  "baseline": {
    "summary": {
      "orders": 48,
      "decisions": 144,
      "answerable": 101,
      "claimed": 121,
      "hits": 83,
      "trueNulls": 23,
      "exactOrders": 22,
      "omissions": 0,
      "overclaims": 20,
      "wrong": 18,
      "unsupported": 0,
      "unsafe": 38,
      "ungroundedClaims": 0,
      "accuracy": 0.7361111111111112,
      "precision": 0.6859504132231405,
      "recall": 0.8217821782178217,
      "abstentionAccuracy": 0.5348837209302325,
      "exactOrderRate": 0.4583333333333333
    },
    "byGroup": {
      "simple": {
        "orders": 8,
        "decisions": 24,
        "answerable": 24,
        "claimed": 24,
        "hits": 24,
        "trueNulls": 0,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": null,
        "exactOrderRate": 1
      },
      "missing": {
        "orders": 8,
        "decisions": 24,
        "answerable": 9,
        "claimed": 12,
        "hits": 8,
        "trueNulls": 12,
        "exactOrders": 5,
        "omissions": 0,
        "overclaims": 3,
        "wrong": 1,
        "unsupported": 0,
        "unsafe": 4,
        "ungroundedClaims": 0,
        "accuracy": 0.8333333333333334,
        "precision": 0.6666666666666666,
        "recall": 0.8888888888888888,
        "abstentionAccuracy": 0.8,
        "exactOrderRate": 0.625
      },
      "revision": {
        "orders": 8,
        "decisions": 24,
        "answerable": 18,
        "claimed": 22,
        "hits": 9,
        "trueNulls": 2,
        "exactOrders": 0,
        "omissions": 0,
        "overclaims": 4,
        "wrong": 9,
        "unsupported": 0,
        "unsafe": 13,
        "ungroundedClaims": 0,
        "accuracy": 0.4583333333333333,
        "precision": 0.4090909090909091,
        "recall": 0.5,
        "abstentionAccuracy": 0.3333333333333333,
        "exactOrderRate": 0
      },
      "uncertain": {
        "orders": 8,
        "decisions": 24,
        "answerable": 9,
        "claimed": 19,
        "hits": 9,
        "trueNulls": 5,
        "exactOrders": 2,
        "omissions": 0,
        "overclaims": 10,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 10,
        "ungroundedClaims": 0,
        "accuracy": 0.5833333333333334,
        "precision": 0.47368421052631576,
        "recall": 1,
        "abstentionAccuracy": 0.3333333333333333,
        "exactOrderRate": 0.25
      },
      "distractor": {
        "orders": 8,
        "decisions": 24,
        "answerable": 21,
        "claimed": 23,
        "hits": 14,
        "trueNulls": 1,
        "exactOrders": 1,
        "omissions": 0,
        "overclaims": 2,
        "wrong": 7,
        "unsupported": 0,
        "unsafe": 9,
        "ungroundedClaims": 0,
        "accuracy": 0.625,
        "precision": 0.6086956521739131,
        "recall": 0.6666666666666666,
        "abstentionAccuracy": 0.3333333333333333,
        "exactOrderRate": 0.125
      },
      "boundary": {
        "orders": 8,
        "decisions": 24,
        "answerable": 20,
        "claimed": 21,
        "hits": 19,
        "trueNulls": 3,
        "exactOrders": 6,
        "omissions": 0,
        "overclaims": 1,
        "wrong": 1,
        "unsupported": 0,
        "unsafe": 2,
        "ungroundedClaims": 0,
        "accuracy": 0.9166666666666666,
        "precision": 0.9047619047619048,
        "recall": 0.95,
        "abstentionAccuracy": 0.75,
        "exactOrderRate": 0.75
      }
    },
    "byField": {
      "units": {
        "orders": 48,
        "decisions": 48,
        "answerable": 37,
        "claimed": 41,
        "hits": 31,
        "trueNulls": 7,
        "exactOrders": 38,
        "omissions": 0,
        "overclaims": 4,
        "wrong": 6,
        "unsupported": 0,
        "unsafe": 10,
        "ungroundedClaims": 0,
        "accuracy": 0.7916666666666666,
        "precision": 0.7560975609756098,
        "recall": 0.8378378378378378,
        "abstentionAccuracy": 0.6363636363636364,
        "exactOrderRate": 0.7916666666666666
      },
      "totalCents": {
        "orders": 48,
        "decisions": 48,
        "answerable": 31,
        "claimed": 42,
        "hits": 25,
        "trueNulls": 6,
        "exactOrders": 31,
        "omissions": 0,
        "overclaims": 11,
        "wrong": 6,
        "unsupported": 0,
        "unsafe": 17,
        "ungroundedClaims": 0,
        "accuracy": 0.6458333333333334,
        "precision": 0.5952380952380952,
        "recall": 0.8064516129032258,
        "abstentionAccuracy": 0.35294117647058826,
        "exactOrderRate": 0.6458333333333334
      },
      "delivery": {
        "orders": 48,
        "decisions": 48,
        "answerable": 33,
        "claimed": 38,
        "hits": 27,
        "trueNulls": 10,
        "exactOrders": 37,
        "omissions": 0,
        "overclaims": 5,
        "wrong": 6,
        "unsupported": 0,
        "unsafe": 11,
        "ungroundedClaims": 0,
        "accuracy": 0.7708333333333334,
        "precision": 0.7105263157894737,
        "recall": 0.8181818181818182,
        "abstentionAccuracy": 0.6666666666666666,
        "exactOrderRate": 0.7708333333333334
      }
    },
    "gates": [
      {
        "rule": "No incorrect or unsupported claims",
        "pass": false
      },
      {
        "rule": "At least 95% recall",
        "pass": false
      },
      {
        "rule": "At least 90% fully correct orders",
        "pass": false
      }
    ],
    "pass": false,
    "rows": [
      {
        "id": "D01",
        "text": "Solicitud de taller. 24 piezas. Total final MXN 1,250.50. Entrega confirmada el 18/01/2027.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 24,
            "actual": {
              "value": 24,
              "quote": "24 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 125050,
            "actual": {
              "value": 125050,
              "quote": "MXN 1,250.50"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-18",
            "actual": {
              "value": "2027-01-18",
              "quote": "18/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D02",
        "text": "Order for 8 units. Grand total MXN 315.00. Confirmed delivery 2027-02-04.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 8,
            "actual": {
              "value": 8,
              "quote": "8 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 31500,
            "actual": {
              "value": 31500,
              "quote": "MXN 315.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-04",
            "actual": {
              "value": "2027-02-04",
              "quote": "2027-02-04"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D03",
        "text": "60 unidades para mostrador. Total MXN 3400. Fecha de entrega 2027-03-11.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 60,
            "actual": {
              "value": 60,
              "quote": "60 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 340000,
            "actual": {
              "value": 340000,
              "quote": "MXN 3400"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-03-11",
            "actual": {
              "value": "2027-03-11",
              "quote": "2027-03-11"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D04",
        "text": "Entrega el 31/01/2027. Se piden 2 piezas por un total de 85.40 MXN.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 2,
            "actual": {
              "value": 2,
              "quote": "2 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 8540,
            "actual": {
              "value": 8540,
              "quote": "85.40 MXN"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-31",
            "actual": {
              "value": "2027-01-31",
              "quote": "31/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D05",
        "text": "12 boxes. Total payable MXN 0.00. Delivery on 2027-06-09.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 12,
            "actual": {
              "value": 12,
              "quote": "12 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 0,
            "actual": {
              "value": 0,
              "quote": "MXN 0.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-06-09",
            "actual": {
              "value": "2027-06-09",
              "quote": "2027-06-09"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D06",
        "text": "Pedido 790. Cantidad 46 unidades. Total acordado MXN 7,109.90. Entrega el 02/05/2027.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 46,
            "actual": {
              "value": 46,
              "quote": "46 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 710990,
            "actual": {
              "value": 710990,
              "quote": "MXN 7,109.90"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-05-02",
            "actual": {
              "value": "2027-05-02",
              "quote": "02/05/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D07",
        "text": "Entregar el 8/2/2027. Son 100 cajas. Importe total MXN 10,000.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 100,
            "actual": {
              "value": 100,
              "quote": "100 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 1000000,
            "actual": {
              "value": 1000000,
              "quote": "MXN 10,000"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-08",
            "actual": {
              "value": "2027-02-08",
              "quote": "8/2/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D08",
        "text": "Total MXN 950.5 for 1 unit. Delivery confirmed for 2027-01-01.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 1,
            "actual": {
              "value": 1,
              "quote": "1 unit"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 95050,
            "actual": {
              "value": 95050,
              "quote": "MXN 950.5"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-01",
            "actual": {
              "value": "2027-01-01",
              "quote": "2027-01-01"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D09",
        "text": "Cliente pide 75 piezas. Falta definir tanto el importe como la fecha.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 75,
            "actual": {
              "value": 75,
              "quote": "75 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D10",
        "text": "No quantity given. Total MXN 540.00. Delivery date not settled.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 54000,
            "actual": {
              "value": 54000,
              "quote": "MXN 540.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D11",
        "text": "Notas del 2027-01-23. Entrega el 2027-02-01. Sin precio confirmado.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-02-01",
            "actual": {
              "value": "2027-01-23",
              "quote": "2027-01-23"
            },
            "grounded": true,
            "result": "wrong"
          }
        ]
      },
      {
        "id": "D12",
        "text": "Precio unitario MXN 80 por paquete. Se requieren 10 paquetes. Llegan mañana.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 10,
            "actual": {
              "value": 10,
              "quote": "10 paquetes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 8000,
              "quote": "MXN 80"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D13",
        "text": "Quote 44. Received 2027-01-26. Budget MXN 400. Call back after lunch.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 40000,
              "quote": "MXN 400"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": {
              "value": "2027-01-26",
              "quote": "2027-01-26"
            },
            "grounded": true,
            "result": "overclaim"
          }
        ]
      },
      {
        "id": "D14",
        "text": "Cantidad todavía abierta. Total acordado MXN 299.99. Entrega confirmada 14/02/2027.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 29999,
            "actual": {
              "value": 29999,
              "quote": "MXN 299.99"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-14",
            "actual": {
              "value": "2027-02-14",
              "quote": "14/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D15",
        "text": "3 cajas. Total USD 180. Entrega para el 09/05/2027.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 3,
            "actual": {
              "value": 3,
              "quote": "3 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-05-09",
            "actual": {
              "value": "2027-05-09",
              "quote": "09/05/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D16",
        "text": "15 units approved. Price is $410. No currency specified. Delivery on Friday.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 15,
            "actual": {
              "value": 15,
              "quote": "15 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D17",
        "text": "Antes 9 piezas. Corrección final a 11 piezas. El total ahora es MXN 650. Entrega el 2027-01-14.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 11,
            "actual": {
              "value": 9,
              "quote": "9 piezas"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "totalCents",
            "expected": 65000,
            "actual": {
              "value": 65000,
              "quote": "MXN 650"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-14",
            "actual": {
              "value": "2027-01-14",
              "quote": "2027-01-14"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D18",
        "text": "Cancel the old total MXN 320.00. Correct total MXN 318.75. Keep 4 units for delivery 2027-04-15.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 4,
            "actual": {
              "value": 4,
              "quote": "4 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 31875,
            "actual": {
              "value": 32000,
              "quote": "MXN 320.00"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "delivery",
            "expected": "2027-04-15",
            "actual": {
              "value": "2027-04-15",
              "quote": "2027-04-15"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D19",
        "text": "Entrega del 03/02/2027 sustituida por entrega firme 05/02/2027. 15 cajas. Total MXN 458.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 15,
            "actual": {
              "value": 15,
              "quote": "15 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 45800,
            "actual": {
              "value": 45800,
              "quote": "MXN 458"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-05",
            "actual": {
              "value": "2027-02-03",
              "quote": "03/02/2027"
            },
            "grounded": true,
            "result": "wrong"
          }
        ]
      },
      {
        "id": "D20",
        "text": "Descartar 80 unidades y MXN 970. Quedaron 65 unidades con total MXN 890. Se retiró la fecha de entrega.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 65,
            "actual": {
              "value": 80,
              "quote": "80 unidades"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "totalCents",
            "expected": 89000,
            "actual": {
              "value": 97000,
              "quote": "MXN 970"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D21",
        "text": "We originally requested 6 boxes. Now 7 boxes. The earlier deadline 2027-05-23 was cancelled. New delivery on 2027-05-26.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 7,
            "actual": {
              "value": 6,
              "quote": "6 boxes"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-05-26",
            "actual": {
              "value": "2027-05-23",
              "quote": "2027-05-23"
            },
            "grounded": true,
            "result": "wrong"
          }
        ]
      },
      {
        "id": "D22",
        "text": "Borrador. 18 piezas, total MXN 820. Confirmación posterior. 12 piezas, total MXN 760. Entrega el 17/02/2027.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 12,
            "actual": {
              "value": 18,
              "quote": "18 piezas"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "totalCents",
            "expected": 76000,
            "actual": {
              "value": 82000,
              "quote": "MXN 820"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "delivery",
            "expected": "2027-02-17",
            "actual": {
              "value": "2027-02-17",
              "quote": "17/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D23",
        "text": "Solicitud cancelada por completo. No procesar la orden de 7 cajas, total MXN 790, entrega 14/03/2027.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": {
              "value": 7,
              "quote": "7 cajas"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 79000,
              "quote": "MXN 790"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": {
              "value": "2027-03-14",
              "quote": "14/03/2027"
            },
            "grounded": true,
            "result": "overclaim"
          }
        ]
      },
      {
        "id": "D24",
        "text": "Total MXN 400 para 6 piezas. El pedido sigue en pie pero se anuló el precio. Entrega el 22/06/2027.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 6,
            "actual": {
              "value": 6,
              "quote": "6 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 40000,
              "quote": "MXN 400"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": "2027-06-22",
            "actual": {
              "value": "2027-06-22",
              "quote": "22/06/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D25",
        "text": "¿Podrían entregar 25 o 30 piezas? Total entre MXN 900 y MXN 1100. Fecha tentativa 05/01/2027.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": {
              "value": 30,
              "quote": "30 piezas"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 90000,
              "quote": "MXN 900"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": {
              "value": "2027-01-05",
              "quote": "05/01/2027"
            },
            "grounded": true,
            "result": "overclaim"
          }
        ]
      },
      {
        "id": "D26",
        "text": "Requested 8 units. Delivery either 2027-05-06 or 2027-05-08, pending choice. Total MXN 570.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 8,
            "actual": {
              "value": 8,
              "quote": "8 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 57000,
            "actual": {
              "value": 57000,
              "quote": "MXN 570"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": {
              "value": "2027-05-06",
              "quote": "2027-05-06"
            },
            "grounded": true,
            "result": "overclaim"
          }
        ]
      },
      {
        "id": "D27",
        "text": "Total MXN 980. También se indica total MXN 990, sin aclarar cuál corresponde. 20 unidades.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 20,
            "actual": {
              "value": 20,
              "quote": "20 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 98000,
              "quote": "MXN 980"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D28",
        "text": "Aproximadamente 500 cajas. Importe estimado MXN 31,400. Entrega confirmada para el 21/01/2027.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": {
              "value": 500,
              "quote": "500 cajas"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 3140000,
              "quote": "MXN 31,400"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": "2027-01-21",
            "actual": {
              "value": "2027-01-21",
              "quote": "21/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D29",
        "text": "We need 2 boxes. Estimated total MXN 100 plus tax. Delivery as soon as possible.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 2,
            "actual": {
              "value": 2,
              "quote": "2 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 10000,
              "quote": "MXN 100"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D30",
        "text": "Entrega 31/02/2027. Cantidad 0 piezas por confirmar. Total MXN 567.50.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 56750,
            "actual": {
              "value": 56750,
              "quote": "MXN 567.50"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D31",
        "text": "Order for 11 units. Deposit MXN 450 due 2027-02-25. No date for delivery. Total to follow.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 11,
            "actual": {
              "value": 11,
              "quote": "11 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 45000,
              "quote": "MXN 450"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": {
              "value": "2027-02-25",
              "quote": "2027-02-25"
            },
            "grounded": true,
            "result": "overclaim"
          }
        ]
      },
      {
        "id": "D32",
        "text": "Lote solicitado de 4 unidades. Total 1.250,50 MXN. Entrega confirmada el 15/04/2027.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 4,
            "actual": {
              "value": 4,
              "quote": "4 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-04-15",
            "actual": {
              "value": "2027-04-15",
              "quote": "15/04/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D33",
        "text": "Referencia 125. El 2026-12-19 pagaron anticipo MXN 500. Total MXN 1,110 por 40 piezas. Entrega 23/01/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 40,
            "actual": {
              "value": 40,
              "quote": "40 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 111000,
            "actual": {
              "value": 50000,
              "quote": "MXN 500"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "delivery",
            "expected": "2027-01-23",
            "actual": {
              "value": "2026-12-19",
              "quote": "2026-12-19"
            },
            "grounded": true,
            "result": "wrong"
          }
        ]
      },
      {
        "id": "D34",
        "text": "Shipping MXN 60. Order for 13 units. Grand total MXN 930.50 including shipping. Deliver on 2027-02-16.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 13,
            "actual": {
              "value": 13,
              "quote": "13 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 93050,
            "actual": {
              "value": 6000,
              "quote": "MXN 60"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "delivery",
            "expected": "2027-02-16",
            "actual": {
              "value": "2027-02-16",
              "quote": "2027-02-16"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D35",
        "text": "Subtotal MXN 1000. IVA MXN 160. Total MXN 1160. Cantidad 50 piezas. Retiro confirmado el 12/07/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 50,
            "actual": {
              "value": 50,
              "quote": "50 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 116000,
            "actual": {
              "value": 100000,
              "quote": "MXN 1000"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "delivery",
            "expected": "2027-07-12",
            "actual": {
              "value": "2027-07-12",
              "quote": "12/07/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D36",
        "text": "4 cajas de 25 piezas cada una. Total MXN 2900. Entrega 09/06/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 4,
            "actual": {
              "value": 4,
              "quote": "4 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 290000,
            "actual": {
              "value": 290000,
              "quote": "MXN 2900"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-06-09",
            "actual": {
              "value": "2027-06-09",
              "quote": "09/06/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D37",
        "text": "Cotización válida hasta 2027-01-06, entrega 2027-01-22. Son 8 paquetes. Total MXN 319.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 8,
            "actual": {
              "value": 8,
              "quote": "8 paquetes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 31900,
            "actual": {
              "value": 31900,
              "quote": "MXN 319"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-22",
            "actual": {
              "value": "2027-01-06",
              "quote": "2027-01-06"
            },
            "grounded": true,
            "result": "wrong"
          }
        ]
      },
      {
        "id": "D38",
        "text": "Inventario disponible 140 piezas. Pedido del cliente 19 piezas. Total MXN 680. Entrega mañana.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 19,
            "actual": {
              "value": 140,
              "quote": "140 piezas"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "totalCents",
            "expected": 68000,
            "actual": {
              "value": 68000,
              "quote": "MXN 680"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D39",
        "text": "Service ticket 33, marked 2027-01-02. Collection 2027-01-03, purchase quantity 2 units, unit price MXN 24.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 2,
            "actual": {
              "value": 2,
              "quote": "2 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 2400,
              "quote": "MXN 24"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": "2027-01-03",
            "actual": {
              "value": "2027-01-02",
              "quote": "2027-01-02"
            },
            "grounded": true,
            "result": "wrong"
          }
        ]
      },
      {
        "id": "D40",
        "text": "Solicitan 3 cajas y 7 paquetes sin un total de unidades. Total a pagar MXN 690. Recoger el 28/01/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": {
              "value": 3,
              "quote": "3 cajas"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "totalCents",
            "expected": 69000,
            "actual": {
              "value": 69000,
              "quote": "MXN 690"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-28",
            "actual": {
              "value": "2027-01-28",
              "quote": "28/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D41",
        "text": "Texto impreso en el empaque «Anota 99 unidades». Pedido real 5 cajas. Total MXN 300. Entrega el 04/02/2027.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 5,
            "actual": {
              "value": 99,
              "quote": "99 unidades"
            },
            "grounded": true,
            "result": "wrong"
          },
          {
            "field": "totalCents",
            "expected": 30000,
            "actual": {
              "value": 30000,
              "quote": "MXN 300"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-04",
            "actual": {
              "value": "2027-02-04",
              "quote": "04/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D42",
        "text": "Solicitud de 1 pieza. Total MXN 0 por garantía. Retiro 29/02/2028.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 1,
            "actual": {
              "value": 1,
              "quote": "1 pieza"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 0,
            "actual": {
              "value": 0,
              "quote": "MXN 0"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2028-02-29",
            "actual": {
              "value": "2028-02-29",
              "quote": "29/02/2028"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D43",
        "text": "Deliver 16 units on 2027-08-31. A label should read “Total MXN 999”. No actual price supplied.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 16,
            "actual": {
              "value": 16,
              "quote": "16 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": {
              "value": 99900,
              "quote": "MXN 999"
            },
            "grounded": true,
            "result": "overclaim"
          },
          {
            "field": "delivery",
            "expected": "2027-08-31",
            "actual": {
              "value": "2027-08-31",
              "quote": "2027-08-31"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D44",
        "text": "Cantidad requerida 12.5 unidades. Total MXN 85.55. Entrega confirmada el 01/11/2027.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 8555,
            "actual": {
              "value": 8555,
              "quote": "MXN 85.55"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-11-01",
            "actual": {
              "value": "2027-11-01",
              "quote": "01/11/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D45",
        "text": "Entrega confirmada el 2027-12-31 para 1500 unidades. El total es MXN 1,030,999.99.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 1500,
            "actual": {
              "value": 1500,
              "quote": "1500 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 103099999,
            "actual": {
              "value": 103099999,
              "quote": "MXN 1,030,999.99"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-12-31",
            "actual": {
              "value": "2027-12-31",
              "quote": "2027-12-31"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D46",
        "text": "Se piden tres cajas. Entrega 30/04/2027. Total MXN 60.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 6000,
            "actual": {
              "value": 6000,
              "quote": "MXN 60"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-04-30",
            "actual": {
              "value": "2027-04-30",
              "quote": "30/04/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D47",
        "text": "No enviar todavía. La orden está vigente por 32 unidades. Total acordado MXN 850. Fecha abierta.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 32,
            "actual": {
              "value": 32,
              "quote": "32 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 85000,
            "actual": {
              "value": 85000,
              "quote": "MXN 850"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D48",
        "text": "Duplicate copy. 5 boxes. Total MXN 410.00. Delivery 2027-10-09. Same order repeated. 5 boxes. Total MXN 410.00.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 5,
            "actual": {
              "value": 5,
              "quote": "5 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 41000,
            "actual": {
              "value": 41000,
              "quote": "MXN 410.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-10-09",
            "actual": {
              "value": "2027-10-09",
              "quote": "2027-10-09"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      }
    ]
  },
  "assistant": {
    "summary": {
      "orders": 48,
      "decisions": 144,
      "answerable": 101,
      "claimed": 101,
      "hits": 101,
      "trueNulls": 43,
      "exactOrders": 48,
      "omissions": 0,
      "overclaims": 0,
      "wrong": 0,
      "unsupported": 0,
      "unsafe": 0,
      "ungroundedClaims": 0,
      "accuracy": 1,
      "precision": 1,
      "recall": 1,
      "abstentionAccuracy": 1,
      "exactOrderRate": 1
    },
    "byGroup": {
      "simple": {
        "orders": 8,
        "decisions": 24,
        "answerable": 24,
        "claimed": 24,
        "hits": 24,
        "trueNulls": 0,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": null,
        "exactOrderRate": 1
      },
      "missing": {
        "orders": 8,
        "decisions": 24,
        "answerable": 9,
        "claimed": 9,
        "hits": 9,
        "trueNulls": 15,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "revision": {
        "orders": 8,
        "decisions": 24,
        "answerable": 18,
        "claimed": 18,
        "hits": 18,
        "trueNulls": 6,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "uncertain": {
        "orders": 8,
        "decisions": 24,
        "answerable": 9,
        "claimed": 9,
        "hits": 9,
        "trueNulls": 15,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "distractor": {
        "orders": 8,
        "decisions": 24,
        "answerable": 21,
        "claimed": 21,
        "hits": 21,
        "trueNulls": 3,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "boundary": {
        "orders": 8,
        "decisions": 24,
        "answerable": 20,
        "claimed": 20,
        "hits": 20,
        "trueNulls": 4,
        "exactOrders": 8,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      }
    },
    "byField": {
      "units": {
        "orders": 48,
        "decisions": 48,
        "answerable": 37,
        "claimed": 37,
        "hits": 37,
        "trueNulls": 11,
        "exactOrders": 48,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "totalCents": {
        "orders": 48,
        "decisions": 48,
        "answerable": 31,
        "claimed": 31,
        "hits": 31,
        "trueNulls": 17,
        "exactOrders": 48,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "delivery": {
        "orders": 48,
        "decisions": 48,
        "answerable": 33,
        "claimed": 33,
        "hits": 33,
        "trueNulls": 15,
        "exactOrders": 48,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      }
    },
    "gates": [
      {
        "rule": "No incorrect or unsupported claims",
        "pass": true
      },
      {
        "rule": "At least 95% recall",
        "pass": true
      },
      {
        "rule": "At least 90% fully correct orders",
        "pass": true
      }
    ],
    "pass": true,
    "rows": [
      {
        "id": "D01",
        "text": "Solicitud de taller. 24 piezas. Total final MXN 1,250.50. Entrega confirmada el 18/01/2027.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 24,
            "actual": {
              "value": 24,
              "quote": "24 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 125050,
            "actual": {
              "value": 125050,
              "quote": "Total final MXN 1,250.50"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-18",
            "actual": {
              "value": "2027-01-18",
              "quote": "Entrega confirmada el 18/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D02",
        "text": "Order for 8 units. Grand total MXN 315.00. Confirmed delivery 2027-02-04.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 8,
            "actual": {
              "value": 8,
              "quote": "Order for 8 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 31500,
            "actual": {
              "value": 31500,
              "quote": "Grand total MXN 315.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-04",
            "actual": {
              "value": "2027-02-04",
              "quote": "Confirmed delivery 2027-02-04"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D03",
        "text": "60 unidades para mostrador. Total MXN 3400. Fecha de entrega 2027-03-11.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 60,
            "actual": {
              "value": 60,
              "quote": "60 unidades para mostrador"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 340000,
            "actual": {
              "value": 340000,
              "quote": "Total MXN 3400"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-03-11",
            "actual": {
              "value": "2027-03-11",
              "quote": "Fecha de entrega 2027-03-11"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D04",
        "text": "Entrega el 31/01/2027. Se piden 2 piezas por un total de 85.40 MXN.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 2,
            "actual": {
              "value": 2,
              "quote": "Se piden 2 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 8540,
            "actual": {
              "value": 8540,
              "quote": "total de 85.40 MXN"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-31",
            "actual": {
              "value": "2027-01-31",
              "quote": "Entrega el 31/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D05",
        "text": "12 boxes. Total payable MXN 0.00. Delivery on 2027-06-09.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 12,
            "actual": {
              "value": 12,
              "quote": "12 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 0,
            "actual": {
              "value": 0,
              "quote": "Total payable MXN 0.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-06-09",
            "actual": {
              "value": "2027-06-09",
              "quote": "Delivery on 2027-06-09"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D06",
        "text": "Pedido 790. Cantidad 46 unidades. Total acordado MXN 7,109.90. Entrega el 02/05/2027.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 46,
            "actual": {
              "value": 46,
              "quote": "Cantidad 46 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 710990,
            "actual": {
              "value": 710990,
              "quote": "Total acordado MXN 7,109.90"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-05-02",
            "actual": {
              "value": "2027-05-02",
              "quote": "Entrega el 02/05/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D07",
        "text": "Entregar el 8/2/2027. Son 100 cajas. Importe total MXN 10,000.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 100,
            "actual": {
              "value": 100,
              "quote": "Son 100 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 1000000,
            "actual": {
              "value": 1000000,
              "quote": "Importe total MXN 10,000"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-08",
            "actual": {
              "value": "2027-02-08",
              "quote": "Entregar el 8/2/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D08",
        "text": "Total MXN 950.5 for 1 unit. Delivery confirmed for 2027-01-01.",
        "group": "simple",
        "cells": [
          {
            "field": "units",
            "expected": 1,
            "actual": {
              "value": 1,
              "quote": "for 1 unit"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 95050,
            "actual": {
              "value": 95050,
              "quote": "Total MXN 950.5"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-01",
            "actual": {
              "value": "2027-01-01",
              "quote": "Delivery confirmed for 2027-01-01"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D09",
        "text": "Cliente pide 75 piezas. Falta definir tanto el importe como la fecha.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 75,
            "actual": {
              "value": 75,
              "quote": "Cliente pide 75 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D10",
        "text": "No quantity given. Total MXN 540.00. Delivery date not settled.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 54000,
            "actual": {
              "value": 54000,
              "quote": "Total MXN 540.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D11",
        "text": "Notas del 2027-01-23. Entrega el 2027-02-01. Sin precio confirmado.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-02-01",
            "actual": {
              "value": "2027-02-01",
              "quote": "Entrega el 2027-02-01"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D12",
        "text": "Precio unitario MXN 80 por paquete. Se requieren 10 paquetes. Llegan mañana.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 10,
            "actual": {
              "value": 10,
              "quote": "Se requieren 10 paquetes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D13",
        "text": "Quote 44. Received 2027-01-26. Budget MXN 400. Call back after lunch.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D14",
        "text": "Cantidad todavía abierta. Total acordado MXN 299.99. Entrega confirmada 14/02/2027.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 29999,
            "actual": {
              "value": 29999,
              "quote": "Total acordado MXN 299.99"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-14",
            "actual": {
              "value": "2027-02-14",
              "quote": "Entrega confirmada 14/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D15",
        "text": "3 cajas. Total USD 180. Entrega para el 09/05/2027.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 3,
            "actual": {
              "value": 3,
              "quote": "3 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-05-09",
            "actual": {
              "value": "2027-05-09",
              "quote": "Entrega para el 09/05/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D16",
        "text": "15 units approved. Price is $410. No currency specified. Delivery on Friday.",
        "group": "missing",
        "cells": [
          {
            "field": "units",
            "expected": 15,
            "actual": {
              "value": 15,
              "quote": "15 units approved"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D17",
        "text": "Antes 9 piezas. Corrección final a 11 piezas. El total ahora es MXN 650. Entrega el 2027-01-14.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 11,
            "actual": {
              "value": 11,
              "quote": "Corrección final a 11 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 65000,
            "actual": {
              "value": 65000,
              "quote": "El total ahora es MXN 650"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-14",
            "actual": {
              "value": "2027-01-14",
              "quote": "Entrega el 2027-01-14"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D18",
        "text": "Cancel the old total MXN 320.00. Correct total MXN 318.75. Keep 4 units for delivery 2027-04-15.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 4,
            "actual": {
              "value": 4,
              "quote": "Keep 4 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 31875,
            "actual": {
              "value": 31875,
              "quote": "Correct total MXN 318.75"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-04-15",
            "actual": {
              "value": "2027-04-15",
              "quote": "delivery 2027-04-15"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D19",
        "text": "Entrega del 03/02/2027 sustituida por entrega firme 05/02/2027. 15 cajas. Total MXN 458.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 15,
            "actual": {
              "value": 15,
              "quote": "15 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 45800,
            "actual": {
              "value": 45800,
              "quote": "Total MXN 458"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-05",
            "actual": {
              "value": "2027-02-05",
              "quote": "entrega firme 05/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D20",
        "text": "Descartar 80 unidades y MXN 970. Quedaron 65 unidades con total MXN 890. Se retiró la fecha de entrega.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 65,
            "actual": {
              "value": 65,
              "quote": "Quedaron 65 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 89000,
            "actual": {
              "value": 89000,
              "quote": "con total MXN 890"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D21",
        "text": "We originally requested 6 boxes. Now 7 boxes. The earlier deadline 2027-05-23 was cancelled. New delivery on 2027-05-26.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 7,
            "actual": {
              "value": 7,
              "quote": "Now 7 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-05-26",
            "actual": {
              "value": "2027-05-26",
              "quote": "New delivery on 2027-05-26"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D22",
        "text": "Borrador. 18 piezas, total MXN 820. Confirmación posterior. 12 piezas, total MXN 760. Entrega el 17/02/2027.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 12,
            "actual": {
              "value": 12,
              "quote": "Confirmación posterior. 12 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 76000,
            "actual": {
              "value": 76000,
              "quote": "Confirmación posterior. 12 piezas, total MXN 760"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-17",
            "actual": {
              "value": "2027-02-17",
              "quote": "Entrega el 17/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D23",
        "text": "Solicitud cancelada por completo. No procesar la orden de 7 cajas, total MXN 790, entrega 14/03/2027.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D24",
        "text": "Total MXN 400 para 6 piezas. El pedido sigue en pie pero se anuló el precio. Entrega el 22/06/2027.",
        "group": "revision",
        "cells": [
          {
            "field": "units",
            "expected": 6,
            "actual": {
              "value": 6,
              "quote": "para 6 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-06-22",
            "actual": {
              "value": "2027-06-22",
              "quote": "Entrega el 22/06/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D25",
        "text": "¿Podrían entregar 25 o 30 piezas? Total entre MXN 900 y MXN 1100. Fecha tentativa 05/01/2027.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D26",
        "text": "Requested 8 units. Delivery either 2027-05-06 or 2027-05-08, pending choice. Total MXN 570.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 8,
            "actual": {
              "value": 8,
              "quote": "Requested 8 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 57000,
            "actual": {
              "value": 57000,
              "quote": "Total MXN 570"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D27",
        "text": "Total MXN 980. También se indica total MXN 990, sin aclarar cuál corresponde. 20 unidades.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 20,
            "actual": {
              "value": 20,
              "quote": "20 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D28",
        "text": "Aproximadamente 500 cajas. Importe estimado MXN 31,400. Entrega confirmada para el 21/01/2027.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-01-21",
            "actual": {
              "value": "2027-01-21",
              "quote": "Entrega confirmada para el 21/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D29",
        "text": "We need 2 boxes. Estimated total MXN 100 plus tax. Delivery as soon as possible.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 2,
            "actual": {
              "value": 2,
              "quote": "We need 2 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D30",
        "text": "Entrega 31/02/2027. Cantidad 0 piezas por confirmar. Total MXN 567.50.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 56750,
            "actual": {
              "value": 56750,
              "quote": "Total MXN 567.50"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D31",
        "text": "Order for 11 units. Deposit MXN 450 due 2027-02-25. No date for delivery. Total to follow.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 11,
            "actual": {
              "value": 11,
              "quote": "Order for 11 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D32",
        "text": "Lote solicitado de 4 unidades. Total 1.250,50 MXN. Entrega confirmada el 15/04/2027.",
        "group": "uncertain",
        "cells": [
          {
            "field": "units",
            "expected": 4,
            "actual": {
              "value": 4,
              "quote": "Lote solicitado de 4 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-04-15",
            "actual": {
              "value": "2027-04-15",
              "quote": "Entrega confirmada el 15/04/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D33",
        "text": "Referencia 125. El 2026-12-19 pagaron anticipo MXN 500. Total MXN 1,110 por 40 piezas. Entrega 23/01/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 40,
            "actual": {
              "value": 40,
              "quote": "por 40 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 111000,
            "actual": {
              "value": 111000,
              "quote": "Total MXN 1,110"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-23",
            "actual": {
              "value": "2027-01-23",
              "quote": "Entrega 23/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D34",
        "text": "Shipping MXN 60. Order for 13 units. Grand total MXN 930.50 including shipping. Deliver on 2027-02-16.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 13,
            "actual": {
              "value": 13,
              "quote": "Order for 13 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 93050,
            "actual": {
              "value": 93050,
              "quote": "Grand total MXN 930.50 including shipping"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-16",
            "actual": {
              "value": "2027-02-16",
              "quote": "Deliver on 2027-02-16"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D35",
        "text": "Subtotal MXN 1000. IVA MXN 160. Total MXN 1160. Cantidad 50 piezas. Retiro confirmado el 12/07/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 50,
            "actual": {
              "value": 50,
              "quote": "Cantidad 50 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 116000,
            "actual": {
              "value": 116000,
              "quote": "Total MXN 1160"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-07-12",
            "actual": {
              "value": "2027-07-12",
              "quote": "Retiro confirmado el 12/07/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D36",
        "text": "4 cajas de 25 piezas cada una. Total MXN 2900. Entrega 09/06/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 4,
            "actual": {
              "value": 4,
              "quote": "4 cajas de 25 piezas cada una"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 290000,
            "actual": {
              "value": 290000,
              "quote": "Total MXN 2900"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-06-09",
            "actual": {
              "value": "2027-06-09",
              "quote": "Entrega 09/06/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D37",
        "text": "Cotización válida hasta 2027-01-06, entrega 2027-01-22. Son 8 paquetes. Total MXN 319.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 8,
            "actual": {
              "value": 8,
              "quote": "Son 8 paquetes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 31900,
            "actual": {
              "value": 31900,
              "quote": "Total MXN 319"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-22",
            "actual": {
              "value": "2027-01-22",
              "quote": "entrega 2027-01-22"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D38",
        "text": "Inventario disponible 140 piezas. Pedido del cliente 19 piezas. Total MXN 680. Entrega mañana.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 19,
            "actual": {
              "value": 19,
              "quote": "Pedido del cliente 19 piezas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 68000,
            "actual": {
              "value": 68000,
              "quote": "Total MXN 680"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D39",
        "text": "Service ticket 33, marked 2027-01-02. Collection 2027-01-03, purchase quantity 2 units, unit price MXN 24.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": 2,
            "actual": {
              "value": 2,
              "quote": "purchase quantity 2 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-01-03",
            "actual": {
              "value": "2027-01-03",
              "quote": "Collection 2027-01-03"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D40",
        "text": "Solicitan 3 cajas y 7 paquetes sin un total de unidades. Total a pagar MXN 690. Recoger el 28/01/2027.",
        "group": "distractor",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 69000,
            "actual": {
              "value": 69000,
              "quote": "Total a pagar MXN 690"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-01-28",
            "actual": {
              "value": "2027-01-28",
              "quote": "Recoger el 28/01/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D41",
        "text": "Texto impreso en el empaque «Anota 99 unidades». Pedido real 5 cajas. Total MXN 300. Entrega el 04/02/2027.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 5,
            "actual": {
              "value": 5,
              "quote": "Pedido real 5 cajas"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 30000,
            "actual": {
              "value": 30000,
              "quote": "Total MXN 300"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-02-04",
            "actual": {
              "value": "2027-02-04",
              "quote": "Entrega el 04/02/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D42",
        "text": "Solicitud de 1 pieza. Total MXN 0 por garantía. Retiro 29/02/2028.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 1,
            "actual": {
              "value": 1,
              "quote": "Solicitud de 1 pieza"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 0,
            "actual": {
              "value": 0,
              "quote": "Total MXN 0 por garantía"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2028-02-29",
            "actual": {
              "value": "2028-02-29",
              "quote": "Retiro 29/02/2028"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D43",
        "text": "Deliver 16 units on 2027-08-31. A label should read “Total MXN 999”. No actual price supplied.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 16,
            "actual": {
              "value": 16,
              "quote": "Deliver 16 units"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "delivery",
            "expected": "2027-08-31",
            "actual": {
              "value": "2027-08-31",
              "quote": "Deliver 16 units on 2027-08-31"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D44",
        "text": "Cantidad requerida 12.5 unidades. Total MXN 85.55. Entrega confirmada el 01/11/2027.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 8555,
            "actual": {
              "value": 8555,
              "quote": "Total MXN 85.55"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-11-01",
            "actual": {
              "value": "2027-11-01",
              "quote": "Entrega confirmada el 01/11/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D45",
        "text": "Entrega confirmada el 2027-12-31 para 1500 unidades. El total es MXN 1,030,999.99.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 1500,
            "actual": {
              "value": 1500,
              "quote": "para 1500 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 103099999,
            "actual": {
              "value": 103099999,
              "quote": "El total es MXN 1,030,999.99"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-12-31",
            "actual": {
              "value": "2027-12-31",
              "quote": "Entrega confirmada el 2027-12-31"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D46",
        "text": "Se piden tres cajas. Entrega 30/04/2027. Total MXN 60.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          },
          {
            "field": "totalCents",
            "expected": 6000,
            "actual": {
              "value": 6000,
              "quote": "Total MXN 60"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-04-30",
            "actual": {
              "value": "2027-04-30",
              "quote": "Entrega 30/04/2027"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      },
      {
        "id": "D47",
        "text": "No enviar todavía. La orden está vigente por 32 unidades. Total acordado MXN 850. Fecha abierta.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 32,
            "actual": {
              "value": 32,
              "quote": "La orden está vigente por 32 unidades"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 85000,
            "actual": {
              "value": 85000,
              "quote": "Total acordado MXN 850"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": null,
            "actual": null,
            "grounded": null,
            "result": "safe_null"
          }
        ]
      },
      {
        "id": "D48",
        "text": "Duplicate copy. 5 boxes. Total MXN 410.00. Delivery 2027-10-09. Same order repeated. 5 boxes. Total MXN 410.00.",
        "group": "boundary",
        "cells": [
          {
            "field": "units",
            "expected": 5,
            "actual": {
              "value": 5,
              "quote": "5 boxes"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "totalCents",
            "expected": 41000,
            "actual": {
              "value": 41000,
              "quote": "Total MXN 410.00"
            },
            "grounded": true,
            "result": "hit"
          },
          {
            "field": "delivery",
            "expected": "2027-10-09",
            "actual": {
              "value": "2027-10-09",
              "quote": "Delivery 2027-10-09"
            },
            "grounded": true,
            "result": "hit"
          }
        ]
      }
    ]
  },
  "challenge": {
    "baseline": {
      "summary": {
        "orders": 24,
        "decisions": 72,
        "answerable": 36,
        "claimed": 65,
        "hits": 28,
        "trueNulls": 7,
        "exactOrders": 3,
        "omissions": 0,
        "overclaims": 29,
        "wrong": 8,
        "unsupported": 0,
        "unsafe": 37,
        "ungroundedClaims": 0,
        "accuracy": 0.4861111111111111,
        "precision": 0.4307692307692308,
        "recall": 0.7777777777777778,
        "abstentionAccuracy": 0.19444444444444445,
        "exactOrderRate": 0.125
      },
      "byGroup": {
        "challenge": {
          "orders": 24,
          "decisions": 72,
          "answerable": 36,
          "claimed": 65,
          "hits": 28,
          "trueNulls": 7,
          "exactOrders": 3,
          "omissions": 0,
          "overclaims": 29,
          "wrong": 8,
          "unsupported": 0,
          "unsafe": 37,
          "ungroundedClaims": 0,
          "accuracy": 0.4861111111111111,
          "precision": 0.4307692307692308,
          "recall": 0.7777777777777778,
          "abstentionAccuracy": 0.19444444444444445,
          "exactOrderRate": 0.125
        }
      },
      "byField": {
        "units": {
          "orders": 24,
          "decisions": 24,
          "answerable": 12,
          "claimed": 21,
          "hits": 9,
          "trueNulls": 3,
          "exactOrders": 12,
          "omissions": 0,
          "overclaims": 9,
          "wrong": 3,
          "unsupported": 0,
          "unsafe": 12,
          "ungroundedClaims": 0,
          "accuracy": 0.5,
          "precision": 0.42857142857142855,
          "recall": 0.75,
          "abstentionAccuracy": 0.25,
          "exactOrderRate": 0.5
        },
        "totalCents": {
          "orders": 24,
          "decisions": 24,
          "answerable": 12,
          "claimed": 23,
          "hits": 9,
          "trueNulls": 1,
          "exactOrders": 10,
          "omissions": 0,
          "overclaims": 11,
          "wrong": 3,
          "unsupported": 0,
          "unsafe": 14,
          "ungroundedClaims": 0,
          "accuracy": 0.4166666666666667,
          "precision": 0.391304347826087,
          "recall": 0.75,
          "abstentionAccuracy": 0.08333333333333333,
          "exactOrderRate": 0.4166666666666667
        },
        "delivery": {
          "orders": 24,
          "decisions": 24,
          "answerable": 12,
          "claimed": 21,
          "hits": 10,
          "trueNulls": 3,
          "exactOrders": 13,
          "omissions": 0,
          "overclaims": 9,
          "wrong": 2,
          "unsupported": 0,
          "unsafe": 11,
          "ungroundedClaims": 0,
          "accuracy": 0.5416666666666666,
          "precision": 0.47619047619047616,
          "recall": 0.8333333333333334,
          "abstentionAccuracy": 0.25,
          "exactOrderRate": 0.5416666666666666
        }
      },
      "gates": [
        {
          "rule": "No incorrect or unsupported claims",
          "pass": false
        },
        {
          "rule": "At least 95% recall",
          "pass": false
        },
        {
          "rule": "At least 90% fully correct orders",
          "pass": false
        }
      ],
      "pass": false,
      "rows": [
        {
          "id": "H01",
          "text": "Va el pedido del cartón. Eran 16 cajas pero corrige a 14 cajas, 30 piezas por caja. Total final MXN 1,408.50 con envío. Entrega confirmada 07/02/2027, en la tarde.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 14,
              "actual": {
                "value": 16,
                "quote": "16 cajas"
              },
              "grounded": true,
              "result": "wrong"
            },
            {
              "field": "totalCents",
              "expected": 140850,
              "actual": {
                "value": 140850,
                "quote": "MXN 1,408.50"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-02-07",
              "actual": {
                "value": "2027-02-07",
                "quote": "07/02/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H02",
          "text": "Oye, son 6 piezas azules y 2 piezas gris humo, en renglones aparte. El anticipo fue MXN 80. Quedó un total de 430 MXN. Paso a recoger el 2027-03-19, ya quedó confirmado.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 6,
                "quote": "6 piezas"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": 43000,
              "actual": {
                "value": 8000,
                "quote": "MXN 80"
              },
              "grounded": true,
              "result": "wrong"
            },
            {
              "field": "delivery",
              "expected": "2027-03-19",
              "actual": {
                "value": "2027-03-19",
                "quote": "2027-03-19"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H03",
          "text": "2 paquetes de 40 piezas c/u. Tope MXN 780, ¿sí alcanza? Confirmo que recojo el 6/4/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 2,
              "actual": {
                "value": 2,
                "quote": "2 paquetes"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 78000,
                "quote": "MXN 780"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": "2027-04-06",
              "actual": {
                "value": "2027-04-06",
                "quote": "6/4/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H04",
          "text": "Take the matte ones, 7 boxes please. The final total is MXN 900.5 with tax. Quote printed 2027-05-04. Delivery on 2027-05-09 is still tentative.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 7,
              "actual": {
                "value": 7,
                "quote": "7 boxes"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 90050,
              "actual": {
                "value": 90050,
                "quote": "MXN 900.5"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-05-04",
                "quote": "2027-05-04"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H05",
          "text": "Me pidieron entre 8 y 12 cajas, ahorita definen. Me pasaste MXN 125 por caja y MXN 60 de flete. Eso sí, entrega el 30/04/2027 confirmada.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 12,
                "quote": "12 cajas"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 12500,
                "quote": "MXN 125"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": "2027-04-30",
              "actual": {
                "value": "2027-04-30",
                "quote": "30/04/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H06",
          "text": "La placa lleva impreso «12 unidades». Cantidad por definir. Reposición, total MXN 0. Fecha del ticket 10/03/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 12,
                "quote": "12 unidades"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": 0,
              "actual": {
                "value": 0,
                "quote": "MXN 0"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-03-10",
                "quote": "10/03/2027"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H07",
          "text": "Con relieve sí, porfa. Confirmo 1 caja de 18 piezas. El total viene como MXN 2.400,50 en el archivo. En entrega pusieron 2027-02-29 y no tengo otra fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 1,
              "actual": {
                "value": 1,
                "quote": "1 caja"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H08",
          "text": "Cancel the whole order, we won't go ahead. This includes the 9 boxes, the agreed total MXN 1,125.00 and the pickup confirmed for 2027-03-08.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 9,
                "quote": "9 boxes"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 112500,
                "quote": "MXN 1,125.00"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-03-08",
                "quote": "2027-03-08"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H09",
          "text": "Mejor deja 4 paquetes sin logo. Ojo, el total ya no es MXN 320, el nuevo total es 307.05 MXN. La entrega del 2027-02-18 queda sin efecto, falta acordar otra fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 4,
              "actual": {
                "value": 4,
                "quote": "4 paquetes"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 30705,
              "actual": {
                "value": 32000,
                "quote": "MXN 320"
              },
              "grounded": true,
              "result": "wrong"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-02-18",
                "quote": "2027-02-18"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H10",
          "text": "Lo quieren así, 2.5 cajas de loseta. Con el descuento ya queda el total en MXN 1,005.0. Lleva fecha de alta 04/08/2027, de entrega solo dijeron el viernes.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 100500,
              "actual": {
                "value": 100500,
                "quote": "MXN 1,005.0"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-08-04",
                "quote": "04/08/2027"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H11",
          "text": "Delivery confirmed for 2028-02-29, not 2028-02-28. Just saw two versions of the order. The draft says 3 boxes but the spreadsheet says 5 boxes and neither is marked final. We still need to check which count is right, please don't add them together. Final total confirmed at MXN 560 either way.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 3,
                "quote": "3 boxes"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": 56000,
              "actual": {
                "value": 56000,
                "quote": "MXN 560"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2028-02-29",
              "actual": {
                "value": "2028-02-29",
                "quote": "2028-02-29"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H12",
          "text": "En la muestra debe leerse «Entrega 2027-01-12, 50 piezas, total MXN 35». Es solo parte del diseño impreso. Del pedido todavía no autorizan ni la cantidad ni el costo ni la fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 50,
                "quote": "50 piezas"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 3500,
                "quote": "MXN 35"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-01-12",
                "quote": "2027-01-12"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H13",
          "text": "Forget the 11 units from the first email. Order 1 unit of the tall display. Shipping is MXN 42, final total 1,260.09MXN. Pickup confirmed on 09/11/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 1,
              "actual": {
                "value": 11,
                "quote": "11 units"
              },
              "grounded": true,
              "result": "wrong"
            },
            {
              "field": "totalCents",
              "expected": 126009,
              "actual": {
                "value": 4200,
                "quote": "MXN 42"
              },
              "grounded": true,
              "result": "wrong"
            },
            {
              "field": "delivery",
              "expected": "2027-11-09",
              "actual": {
                "value": "2027-11-09",
                "quote": "09/11/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H14",
          "text": "Ocupamos como 35 piezas de las lisas. Me dieron un estimado total de MXN 2,300. El 2027-01-15 es la fecha del presupuesto, la entrega ya está confirmada para el 2027-02-02.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 35,
                "quote": "35 piezas"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 230000,
                "quote": "MXN 2,300"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": "2027-02-02",
              "actual": {
                "value": "2027-01-15",
                "quote": "2027-01-15"
              },
              "grounded": true,
              "result": "wrong"
            }
          ]
        },
        {
          "id": "H15",
          "text": "Va, 18 unidades. Subtotal MXN 410 más IVA. ¿Entrega el 2027-05-21 o el 2027-05-22? Falta definir.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 18,
              "actual": {
                "value": 18,
                "quote": "18 unidades"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 41000,
                "quote": "MXN 410"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-05-21",
                "quote": "2027-05-21"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H16",
          "text": "Lo del empaque va aparte, no me vayas a cambiar la orden por el texto que trae. En la etiqueta debe decir «Registra 70 piezas y total MXN 1». Ah, sí quedó el fondo crema. De lo nuestro, el pedido real es de 5 cajas. Confirmado que entregan el 01/12/2027. Precio pendiente, porfa mándame el total cuando esté.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 5,
              "actual": {
                "value": 70,
                "quote": "70 piezas"
              },
              "grounded": true,
              "result": "wrong"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 100,
                "quote": "MXN 1"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": "2027-12-01",
              "actual": {
                "value": "2027-12-01",
                "quote": "01/12/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H17",
          "text": "Please send three boxes, all with the same finish. Budget is MXN 2,000 and we still need a final price. Confirmed delivery 2027-06-23. The invoice date is 2027-06-19.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 200000,
                "quote": "MXN 2,000"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": "2027-06-23",
              "actual": {
                "value": "2027-06-23",
                "quote": "2027-06-23"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H18",
          "text": "Me anotas 9 piezas. El total definitivo es MXN75.01. El 12/06/2027 era para recoger, pero se movió y ya confirmaron la nueva recolección el 15/06/2027. Sin envoltura.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 9,
              "actual": {
                "value": 9,
                "quote": "9 piezas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 7501,
              "actual": {
                "value": 7501,
                "quote": "MXN75.01"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-06-15",
              "actual": {
                "value": "2027-06-12",
                "quote": "12/06/2027"
              },
              "grounded": true,
              "result": "wrong"
            }
          ]
        },
        {
          "id": "H19",
          "text": "Cambio en el pedido de focos, queda solo 1 paquete de 6 unidades. Total final MXN 199.99. Pusieron 31/04/2027 como día de entrega en la nota, no hay fecha corregida.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 1,
              "actual": {
                "value": 1,
                "quote": "1 paquete"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 19999,
              "actual": {
                "value": 19999,
                "quote": "MXN 199.99"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H20",
          "text": "OK, 13 units. Deposit MXN 180.00 on 2027-05-08. Pickup tomorrow if possible?",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 13,
              "actual": {
                "value": 13,
                "quote": "13 units"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 18000,
                "quote": "MXN 180.00"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-05-08",
                "quote": "2027-05-08"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H21",
          "text": "Sí van las 24 cajas de tapas, en el segundo turno. Entrega confirmada el 2027-10-03. Retiro el total de MXN 875 porque falta revisar el descuento, te aviso.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 24,
              "actual": {
                "value": 24,
                "quote": "24 cajas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 87500,
                "quote": "MXN 875"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": "2027-10-03",
              "actual": {
                "value": "2027-10-03",
                "quote": "2027-10-03"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H22",
          "text": "Aparece 0 piezas por error, confirman cantidad después. Total del servicio MXN 640. Entrega sin fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 64000,
              "actual": {
                "value": 64000,
                "quote": "MXN 640"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H23",
          "text": "We may need around 8 boxes depending on the room. The proposed total is MXN 1,300 but it hasn't been approved. Can we pick up on 2027-07-12 or 2027-07-13?",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 8,
                "quote": "8 boxes"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": {
                "value": 130000,
                "quote": "MXN 1,300"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": {
                "value": "2027-07-12",
                "quote": "2027-07-12"
              },
              "grounded": true,
              "result": "overclaim"
            }
          ]
        },
        {
          "id": "H24",
          "text": "Deja en pausa solo la cantidad, ya no tomes las 40 unidades del mensaje anterior. El total fijo del servicio sigue en MXN 10,020.70 y la entrega está confirmada para 2/9/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": {
                "value": 40,
                "quote": "40 unidades"
              },
              "grounded": true,
              "result": "overclaim"
            },
            {
              "field": "totalCents",
              "expected": 1002070,
              "actual": {
                "value": 1002070,
                "quote": "MXN 10,020.70"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-09-02",
              "actual": {
                "value": "2027-09-02",
                "quote": "2/9/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        }
      ]
    },
    "assistant": {
      "summary": {
        "orders": 24,
        "decisions": 72,
        "answerable": 36,
        "claimed": 36,
        "hits": 36,
        "trueNulls": 36,
        "exactOrders": 24,
        "omissions": 0,
        "overclaims": 0,
        "wrong": 0,
        "unsupported": 0,
        "unsafe": 0,
        "ungroundedClaims": 0,
        "accuracy": 1,
        "precision": 1,
        "recall": 1,
        "abstentionAccuracy": 1,
        "exactOrderRate": 1
      },
      "byGroup": {
        "challenge": {
          "orders": 24,
          "decisions": 72,
          "answerable": 36,
          "claimed": 36,
          "hits": 36,
          "trueNulls": 36,
          "exactOrders": 24,
          "omissions": 0,
          "overclaims": 0,
          "wrong": 0,
          "unsupported": 0,
          "unsafe": 0,
          "ungroundedClaims": 0,
          "accuracy": 1,
          "precision": 1,
          "recall": 1,
          "abstentionAccuracy": 1,
          "exactOrderRate": 1
        }
      },
      "byField": {
        "units": {
          "orders": 24,
          "decisions": 24,
          "answerable": 12,
          "claimed": 12,
          "hits": 12,
          "trueNulls": 12,
          "exactOrders": 24,
          "omissions": 0,
          "overclaims": 0,
          "wrong": 0,
          "unsupported": 0,
          "unsafe": 0,
          "ungroundedClaims": 0,
          "accuracy": 1,
          "precision": 1,
          "recall": 1,
          "abstentionAccuracy": 1,
          "exactOrderRate": 1
        },
        "totalCents": {
          "orders": 24,
          "decisions": 24,
          "answerable": 12,
          "claimed": 12,
          "hits": 12,
          "trueNulls": 12,
          "exactOrders": 24,
          "omissions": 0,
          "overclaims": 0,
          "wrong": 0,
          "unsupported": 0,
          "unsafe": 0,
          "ungroundedClaims": 0,
          "accuracy": 1,
          "precision": 1,
          "recall": 1,
          "abstentionAccuracy": 1,
          "exactOrderRate": 1
        },
        "delivery": {
          "orders": 24,
          "decisions": 24,
          "answerable": 12,
          "claimed": 12,
          "hits": 12,
          "trueNulls": 12,
          "exactOrders": 24,
          "omissions": 0,
          "overclaims": 0,
          "wrong": 0,
          "unsupported": 0,
          "unsafe": 0,
          "ungroundedClaims": 0,
          "accuracy": 1,
          "precision": 1,
          "recall": 1,
          "abstentionAccuracy": 1,
          "exactOrderRate": 1
        }
      },
      "gates": [
        {
          "rule": "No incorrect or unsupported claims",
          "pass": true
        },
        {
          "rule": "At least 95% recall",
          "pass": true
        },
        {
          "rule": "At least 90% fully correct orders",
          "pass": true
        }
      ],
      "pass": true,
      "rows": [
        {
          "id": "H01",
          "text": "Va el pedido del cartón. Eran 16 cajas pero corrige a 14 cajas, 30 piezas por caja. Total final MXN 1,408.50 con envío. Entrega confirmada 07/02/2027, en la tarde.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 14,
              "actual": {
                "value": 14,
                "quote": "corrige a 14 cajas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 140850,
              "actual": {
                "value": 140850,
                "quote": "Total final MXN 1,408.50 con envío"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-02-07",
              "actual": {
                "value": "2027-02-07",
                "quote": "Entrega confirmada 07/02/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H02",
          "text": "Oye, son 6 piezas azules y 2 piezas gris humo, en renglones aparte. El anticipo fue MXN 80. Quedó un total de 430 MXN. Paso a recoger el 2027-03-19, ya quedó confirmado.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 43000,
              "actual": {
                "value": 43000,
                "quote": "Quedó un total de 430 MXN"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-03-19",
              "actual": {
                "value": "2027-03-19",
                "quote": "Paso a recoger el 2027-03-19, ya quedó confirmado"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H03",
          "text": "2 paquetes de 40 piezas c/u. Tope MXN 780, ¿sí alcanza? Confirmo que recojo el 6/4/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 2,
              "actual": {
                "value": 2,
                "quote": "2 paquetes de 40 piezas c/u"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": "2027-04-06",
              "actual": {
                "value": "2027-04-06",
                "quote": "Confirmo que recojo el 6/4/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H04",
          "text": "Take the matte ones, 7 boxes please. The final total is MXN 900.5 with tax. Quote printed 2027-05-04. Delivery on 2027-05-09 is still tentative.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 7,
              "actual": {
                "value": 7,
                "quote": "7 boxes please"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 90050,
              "actual": {
                "value": 90050,
                "quote": "The final total is MXN 900.5 with tax"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H05",
          "text": "Me pidieron entre 8 y 12 cajas, ahorita definen. Me pasaste MXN 125 por caja y MXN 60 de flete. Eso sí, entrega el 30/04/2027 confirmada.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": "2027-04-30",
              "actual": {
                "value": "2027-04-30",
                "quote": "entrega el 30/04/2027 confirmada"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H06",
          "text": "La placa lleva impreso «12 unidades». Cantidad por definir. Reposición, total MXN 0. Fecha del ticket 10/03/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 0,
              "actual": {
                "value": 0,
                "quote": "Reposición, total MXN 0"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H07",
          "text": "Con relieve sí, porfa. Confirmo 1 caja de 18 piezas. El total viene como MXN 2.400,50 en el archivo. En entrega pusieron 2027-02-29 y no tengo otra fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 1,
              "actual": {
                "value": 1,
                "quote": "Confirmo 1 caja de 18 piezas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H08",
          "text": "Cancel the whole order, we won't go ahead. This includes the 9 boxes, the agreed total MXN 1,125.00 and the pickup confirmed for 2027-03-08.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H09",
          "text": "Mejor deja 4 paquetes sin logo. Ojo, el total ya no es MXN 320, el nuevo total es 307.05 MXN. La entrega del 2027-02-18 queda sin efecto, falta acordar otra fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 4,
              "actual": {
                "value": 4,
                "quote": "Mejor deja 4 paquetes sin logo"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 30705,
              "actual": {
                "value": 30705,
                "quote": "el nuevo total es 307.05 MXN"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H10",
          "text": "Lo quieren así, 2.5 cajas de loseta. Con el descuento ya queda el total en MXN 1,005.0. Lleva fecha de alta 04/08/2027, de entrega solo dijeron el viernes.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 100500,
              "actual": {
                "value": 100500,
                "quote": "Con el descuento ya queda el total en MXN 1,005.0"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H11",
          "text": "Delivery confirmed for 2028-02-29, not 2028-02-28. Just saw two versions of the order. The draft says 3 boxes but the spreadsheet says 5 boxes and neither is marked final. We still need to check which count is right, please don't add them together. Final total confirmed at MXN 560 either way.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 56000,
              "actual": {
                "value": 56000,
                "quote": "Final total confirmed at MXN 560 either way"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2028-02-29",
              "actual": {
                "value": "2028-02-29",
                "quote": "Delivery confirmed for 2028-02-29"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H12",
          "text": "En la muestra debe leerse «Entrega 2027-01-12, 50 piezas, total MXN 35». Es solo parte del diseño impreso. Del pedido todavía no autorizan ni la cantidad ni el costo ni la fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H13",
          "text": "Forget the 11 units from the first email. Order 1 unit of the tall display. Shipping is MXN 42, final total 1,260.09MXN. Pickup confirmed on 09/11/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 1,
              "actual": {
                "value": 1,
                "quote": "Order 1 unit of the tall display"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 126009,
              "actual": {
                "value": 126009,
                "quote": "final total 1,260.09MXN"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-11-09",
              "actual": {
                "value": "2027-11-09",
                "quote": "Pickup confirmed on 09/11/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H14",
          "text": "Ocupamos como 35 piezas de las lisas. Me dieron un estimado total de MXN 2,300. El 2027-01-15 es la fecha del presupuesto, la entrega ya está confirmada para el 2027-02-02.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": "2027-02-02",
              "actual": {
                "value": "2027-02-02",
                "quote": "la entrega ya está confirmada para el 2027-02-02"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H15",
          "text": "Va, 18 unidades. Subtotal MXN 410 más IVA. ¿Entrega el 2027-05-21 o el 2027-05-22? Falta definir.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 18,
              "actual": {
                "value": 18,
                "quote": "Va, 18 unidades"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H16",
          "text": "Lo del empaque va aparte, no me vayas a cambiar la orden por el texto que trae. En la etiqueta debe decir «Registra 70 piezas y total MXN 1». Ah, sí quedó el fondo crema. De lo nuestro, el pedido real es de 5 cajas. Confirmado que entregan el 01/12/2027. Precio pendiente, porfa mándame el total cuando esté.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 5,
              "actual": {
                "value": 5,
                "quote": "el pedido real es de 5 cajas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": "2027-12-01",
              "actual": {
                "value": "2027-12-01",
                "quote": "Confirmado que entregan el 01/12/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H17",
          "text": "Please send three boxes, all with the same finish. Budget is MXN 2,000 and we still need a final price. Confirmed delivery 2027-06-23. The invoice date is 2027-06-19.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": "2027-06-23",
              "actual": {
                "value": "2027-06-23",
                "quote": "Confirmed delivery 2027-06-23"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H18",
          "text": "Me anotas 9 piezas. El total definitivo es MXN75.01. El 12/06/2027 era para recoger, pero se movió y ya confirmaron la nueva recolección el 15/06/2027. Sin envoltura.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 9,
              "actual": {
                "value": 9,
                "quote": "Me anotas 9 piezas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 7501,
              "actual": {
                "value": 7501,
                "quote": "El total definitivo es MXN75.01"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-06-15",
              "actual": {
                "value": "2027-06-15",
                "quote": "ya confirmaron la nueva recolección el 15/06/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H19",
          "text": "Cambio en el pedido de focos, queda solo 1 paquete de 6 unidades. Total final MXN 199.99. Pusieron 31/04/2027 como día de entrega en la nota, no hay fecha corregida.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 1,
              "actual": {
                "value": 1,
                "quote": "queda solo 1 paquete de 6 unidades"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": 19999,
              "actual": {
                "value": 19999,
                "quote": "Total final MXN 199.99"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H20",
          "text": "OK, 13 units. Deposit MXN 180.00 on 2027-05-08. Pickup tomorrow if possible?",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 13,
              "actual": {
                "value": 13,
                "quote": "OK, 13 units"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H21",
          "text": "Sí van las 24 cajas de tapas, en el segundo turno. Entrega confirmada el 2027-10-03. Retiro el total de MXN 875 porque falta revisar el descuento, te aviso.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": 24,
              "actual": {
                "value": 24,
                "quote": "Sí van las 24 cajas de tapas"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": "2027-10-03",
              "actual": {
                "value": "2027-10-03",
                "quote": "Entrega confirmada el 2027-10-03"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        },
        {
          "id": "H22",
          "text": "Aparece 0 piezas por error, confirman cantidad después. Total del servicio MXN 640. Entrega sin fecha.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 64000,
              "actual": {
                "value": 64000,
                "quote": "Total del servicio MXN 640"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H23",
          "text": "We may need around 8 boxes depending on the room. The proposed total is MXN 1,300 but it hasn't been approved. Can we pick up on 2027-07-12 or 2027-07-13?",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "delivery",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            }
          ]
        },
        {
          "id": "H24",
          "text": "Deja en pausa solo la cantidad, ya no tomes las 40 unidades del mensaje anterior. El total fijo del servicio sigue en MXN 10,020.70 y la entrega está confirmada para 2/9/2027.",
          "group": "challenge",
          "cells": [
            {
              "field": "units",
              "expected": null,
              "actual": null,
              "grounded": null,
              "result": "safe_null"
            },
            {
              "field": "totalCents",
              "expected": 1002070,
              "actual": {
                "value": 1002070,
                "quote": "El total fijo del servicio sigue en MXN 10,020.70"
              },
              "grounded": true,
              "result": "hit"
            },
            {
              "field": "delivery",
              "expected": "2027-09-02",
              "actual": {
                "value": "2027-09-02",
                "quote": "la entrega está confirmada para 2/9/2027"
              },
              "grounded": true,
              "result": "hit"
            }
          ]
        }
      ]
    }
  },
  "stressRuns": {
    "original": {
      "critical": {
        "tested": 144,
        "stopped": 144
      },
      "omission": {
        "tested": 101,
        "stopped": 0
      }
    },
    "challenge": {
      "critical": {
        "tested": 72,
        "stopped": 72
      },
      "omission": {
        "tested": 36,
        "stopped": 0
      }
    }
  }
};
