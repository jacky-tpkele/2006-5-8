// Static reference lists. A regulator link is a starting point for a buyer's checks.
const products = {
  "dc-mcb": {
    "name": "DC MCB",
    "full": "DC miniature circuit breaker",
    "std": "IEC 60947-2",
    "stdDesc": "Potential technical basis for low-voltage circuit-breakers, subject to exact product scope.",
    "points": [
      "Rated DC voltage",
      "Rated current",
      "Number of poles",
      "Breaking capacity",
      "Polarity / interruption method"
    ],
    "related": [
      "DC SPD",
      "PV Combiner Box",
      "DC Isolator Switch"
    ]
  },
  "smart-circuit-breaker": {
    "name": "Smart Wi-Fi MCB",
    "full": "Wi-Fi circuit breaker or remote switch",
    "href": "/products/smart-circuit-breaker",
    "std": "Identify the device function first",
    "stdDesc": "Confirm whether the exact model provides circuit protection or remote switching only. Ask for a function list and test evidence for each claimed protection.",
    "points": [
      "Model code and nameplate ratings",
      "Protection functions or remote switching only",
      "Wireless module model and revision",
      "App name, version and gateway requirements",
      "Report references for the finished product and module"
    ],
    "related": [],
    "request": "Please identify the exact model and confirm whether it includes circuit protection or remote switching only. Send the nameplate, wireless module code and revision, app name and version, gateway requirements and available supporting documents for the module and finished device."
  },
  "ac-mcb": {
    "name": "AC MCB",
    "full": "miniature circuit breaker",
    "std": "IEC 60898-1 / IEC 60947-2",
    "stdDesc": "Potential technical basis depends on intended use and product scope.",
    "points": [
      "Rated voltage",
      "Rated current",
      "Poles",
      "Breaking capacity",
      "Trip curve"
    ],
    "related": [
      "AC SPD",
      "Distribution Box",
      "Energy Meter"
    ]
  },
  "dc-spd": {
    "name": "DC SPD",
    "full": "PV surge protective device",
    "std": "IEC 61643-31",
    "stdDesc": "Potential technical basis for photovoltaic DC surge protective devices.",
    "points": [
      "Ucpv / maximum PV voltage",
      "SPD Type",
      "In / Imax",
      "Backup protection",
      "Installation location"
    ],
    "related": [
      "DC MCB",
      "PV Combiner Box",
      "PV Connector"
    ]
  },
  "ac-spd": {
    "name": "AC SPD",
    "full": "AC surge protective device",
    "std": "IEC 61643-11",
    "stdDesc": "Potential technical basis for AC surge protective devices.",
    "points": [
      "System voltage",
      "SPD Type",
      "Uc",
      "In / Imax",
      "Earthing system"
    ],
    "related": [
      "AC MCB",
      "Distribution Box",
      "Energy Meter"
    ]
  },
  "ats": {
    "name": "ATS",
    "full": "automatic transfer switch",
    "std": "IEC 60947-6-1",
    "stdDesc": "Potential technical basis for transfer switching equipment.",
    "points": [
      "Rated current",
      "Poles",
      "Transfer class",
      "Transfer time",
      "Source configuration"
    ],
    "related": [
      "Contactor",
      "Voltage Protector",
      "Distribution Box"
    ]
  },
  "voltage-protector": {
    "name": "Voltage Protector",
    "full": "over / under voltage protection device",
    "std": "Product classification must be confirmed",
    "stdDesc": "Applicable standard depends strongly on device architecture and function.",
    "points": [
      "Rated voltage",
      "Rated current",
      "Overvoltage threshold",
      "Undervoltage threshold",
      "Reconnect delay"
    ],
    "related": [
      "Energy Meter",
      "AC MCB",
      "ATS"
    ]
  },
  "energy-meter": {
    "name": "Energy Meter",
    "full": "DIN-rail energy meter",
    "std": "IEC 62052 / applicable metering standard",
    "stdDesc": "Applicable metering standards depend on function, accuracy and billing use.",
    "points": [
      "Single / three phase",
      "Voltage",
      "Current / CT input",
      "Accuracy class",
      "Communication"
    ],
    "related": [
      "Voltage Protector",
      "AC SPD",
      "AC MCB"
    ]
  },
  "combiner-box": {
    "name": "PV Combiner Box",
    "full": "solar PV combiner box",
    "std": "IEC 61439 / IEC 62548 context",
    "stdDesc": "Applicable requirements depend on the assembly, enclosure and internal protective devices.",
    "points": [
      "System voltage",
      "String count",
      "String Isc",
      "Fuse rating",
      "SPD / isolator configuration"
    ],
    "related": [
      "DC SPD",
      "DC MCB",
      "PV Connector"
    ]
  },
  "dc-mccb": {
    "name": "DC MCCB",
    "full": "DC molded case circuit breaker",
    "std": "IEC 60947-2",
    "stdDesc": "Potential technical basis for molded-case circuit-breakers.",
    "points": [
      "System DC voltage",
      "Frame current",
      "Breaking capacity",
      "Trip unit",
      "Pole configuration"
    ],
    "related": [
      "Busbar",
      "Battery Disconnect",
      "Battery Fuse"
    ]
  },
  "fuse": {
    "name": "gPV Fuse & Fuse Holder",
    "full": "photovoltaic fuse system",
    "std": "IEC 60269-6",
    "stdDesc": "Potential technical basis for photovoltaic low-voltage fuse systems.",
    "points": [
      "Fuse current",
      "Rated DC voltage",
      "Breaking capacity",
      "Fuse size",
      "String Isc"
    ],
    "related": [
      "PV Combiner Box",
      "DC SPD",
      "PV Connector"
    ]
  },
  "dc-isolator": {
    "name": "DC Isolator Switch",
    "full": "DC switch-disconnector",
    "std": "IEC 60947-3",
    "stdDesc": "Potential technical basis for switch-disconnectors, subject to actual scope.",
    "points": [
      "Rated DC voltage",
      "Rated current",
      "Poles",
      "Utilization category",
      "IP / enclosure"
    ],
    "related": [
      "DC MCB",
      "PV Combiner Box",
      "PV Connector"
    ]
  },
  "pv-connector": {
    "name": "PV Connector",
    "full": "photovoltaic connector",
    "std": "IEC 62852",
    "stdDesc": "Potential technical basis for PV connectors.",
    "points": [
      "Rated voltage",
      "Rated current",
      "Cable cross-section",
      "IP rating",
      "Mating compatibility"
    ],
    "related": [
      "PV Cable",
      "PV Combiner Box",
      "DC SPD"
    ]
  },
  "distribution-box": {
    "name": "Distribution Box",
    "full": "distribution enclosure",
    "std": "IEC 61439 context",
    "stdDesc": "Applicable technical basis depends on whether it is an empty enclosure or assembled distribution system.",
    "points": [
      "Enclosure material",
      "IP rating",
      "Ways / modules",
      "Rated current",
      "Installation environment"
    ],
    "related": [
      "AC MCB",
      "AC SPD",
      "Energy Meter"
    ]
  },
  "contactor": {
    "name": "Contactor",
    "full": "electromagnetic contactor",
    "std": "IEC 60947-4-1",
    "stdDesc": "Potential technical basis for contactors and motor-starters.",
    "points": [
      "Operational current",
      "Coil voltage",
      "Utilization category",
      "Poles",
      "Duty cycle"
    ],
    "related": [
      "Relay",
      "ATS",
      "AC MCB"
    ]
  },
  "relay": {
    "name": "Relay",
    "full": "control relay",
    "std": "IEC 61810 / application dependent",
    "stdDesc": "Applicable standard depends on relay type and end use.",
    "points": [
      "Coil voltage",
      "Contact rating",
      "Contact form",
      "Isolation",
      "Duty"
    ],
    "related": [
      "Contactor",
      "SSR",
      "Voltage Protector"
    ]
  },
  "ssr": {
    "name": "SSR",
    "full": "solid state relay",
    "std": "IEC 62314 / application dependent",
    "stdDesc": "Applicable path depends on switching type, load and construction.",
    "points": [
      "Load voltage",
      "Load current",
      "Control input",
      "Heat dissipation",
      "Switching type"
    ],
    "related": [
      "Relay",
      "Contactor",
      "Distribution Box"
    ]
  },
  "terminal": {
    "name": "Terminal Block",
    "full": "terminal block",
    "std": "IEC 60947-7 series",
    "stdDesc": "Potential technical basis for terminal blocks depending on product type.",
    "points": [
      "Conductor size",
      "Rated current",
      "Rated voltage",
      "Mounting",
      "Terminal function"
    ],
    "related": [
      "Distribution Box",
      "Busbar",
      "Cable Lug"
    ]
  },
  "busbar": {
    "name": "Busbar / Distribution Block",
    "full": "power distribution block",
    "std": "Application dependent",
    "stdDesc": "Technical route depends on whether this is a standalone distribution block or part of an assembly.",
    "points": [
      "Rated current",
      "Conductor size",
      "Insulation",
      "Short-circuit withstand",
      "Mounting"
    ],
    "related": [
      "Distribution Box",
      "Terminal Block",
      "DC MCCB"
    ]
  },
  "battery-disconnect": {
    "name": "Battery Disconnect",
    "full": "battery disconnect switch",
    "std": "Application dependent",
    "stdDesc": "Technical route depends on battery voltage, current and DC switching duty.",
    "points": [
      "Battery voltage",
      "Continuous current",
      "Breaking duty",
      "Poles",
      "Environment"
    ],
    "related": [
      "DC MCCB",
      "Battery Fuse",
      "DC Isolator"
    ]
  },
  "battery-fuse": {
    "name": "Battery Fuse",
    "full": "battery fuse and holder",
    "std": "Application dependent",
    "stdDesc": "Route depends on battery fault current, voltage and fuse class.",
    "points": [
      "DC voltage",
      "Fuse current",
      "Breaking capacity",
      "Fuse class",
      "Battery fault current"
    ],
    "related": [
      "Battery Disconnect",
      "DC MCCB",
      "Busbar"
    ]
  },
  "pv-cable": {
    "name": "PV Cable",
    "full": "solar photovoltaic cable",
    "std": "IEC 62930 / EN 50618 context",
    "stdDesc": "Potential technical basis depends on conductor and insulation construction and target market.",
    "points": [
      "Conductor size",
      "Rated voltage",
      "Temperature rating",
      "UV resistance",
      "Connector compatibility"
    ],
    "related": [
      "PV Connector",
      "PV Combiner Box",
      "DC SPD"
    ]
  },
  "cable-lug": {
    "name": "Cable Lug",
    "full": "cable lug / terminal",
    "std": "Application dependent",
    "stdDesc": "Route depends on conductor type, material and termination method.",
    "points": [
      "Conductor size",
      "Stud size",
      "Material",
      "Plating",
      "Crimping method"
    ],
    "related": [
      "Terminal Block",
      "Busbar",
      "Distribution Box"
    ]
  },
  "rccb": {
    "name": "RCCB",
    "full": "residual current circuit breaker without integral overcurrent protection",
    "std": "Check the model specification",
    "stdDesc": "Ask for the applicable standard and edition for this device and its intended use.",
    "points": [
      "Order code",
      "Rated current",
      "Residual current rating",
      "Poles",
      "Device type"
    ],
    "related": [
      "RCBO",
      "AC MCB"
    ]
  },
  "rcbo": {
    "name": "RCBO",
    "full": "residual current circuit breaker with overcurrent protection",
    "std": "Check the model specification",
    "stdDesc": "Ask for the applicable standard and edition for this device and its intended use.",
    "points": [
      "Order code",
      "Rated current",
      "Residual current rating",
      "Poles",
      "Device type"
    ],
    "related": [
      "RCCB",
      "AC MCB"
    ]
  }
};
const groups={"Europe":["Albania","Andorra","Austria","Belarus","Belgium","Bosnia and Herzegovina","Bulgaria","Croatia","Cyprus","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Iceland","Ireland","Italy","Latvia","Liechtenstein","Lithuania","Luxembourg","Malta","Moldova","Monaco","Montenegro","Netherlands","North Macedonia","Norway","Poland","Portugal","Romania","Russia","San Marino","Serbia","Slovakia","Slovenia","Spain","Sweden","Switzerland","Turkey","Ukraine","United Kingdom","Vatican City","European Union"],"Middle East":["Bahrain","Iran","Iraq","Israel","Jordan","Kuwait","Lebanon","Oman","Palestine","Qatar","Saudi Arabia","Syria","United Arab Emirates","Yemen"],"Asia":["Afghanistan","Armenia","Azerbaijan","Bangladesh","Bhutan","Brunei","Cambodia","China","Georgia","India","Indonesia","Japan","Kazakhstan","Kyrgyzstan","Laos","Malaysia","Maldives","Mongolia","Myanmar","Nepal","North Korea","Pakistan","Philippines","Singapore","South Korea","Sri Lanka","Tajikistan","Thailand","Timor-Leste","Turkmenistan","Uzbekistan","Vietnam"],"Africa":["Algeria","Angola","Benin","Botswana","Burkina Faso","Burundi","Cabo Verde","Cameroon","Central African Republic","Chad","Comoros","Congo","Democratic Republic of the Congo","Côte d’Ivoire","Djibouti","Egypt","Equatorial Guinea","Eritrea","Eswatini","Ethiopia","Gabon","Gambia","Ghana","Guinea","Guinea-Bissau","Kenya","Lesotho","Liberia","Libya","Madagascar","Malawi","Mali","Mauritania","Mauritius","Morocco","Mozambique","Namibia","Niger","Nigeria","Rwanda","São Tomé and Príncipe","Senegal","Seychelles","Sierra Leone","Somalia","South Africa","South Sudan","Sudan","Tanzania","Togo","Tunisia","Uganda","Zambia","Zimbabwe"],"North America":["Antigua and Barbuda","Bahamas","Barbados","Belize","Canada","Costa Rica","Cuba","Dominica","Dominican Republic","El Salvador","Grenada","Guatemala","Haiti","Honduras","Jamaica","Mexico","Nicaragua","Panama","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Trinidad and Tobago","United States"],"South America":["Argentina","Bolivia","Brazil","Chile","Colombia","Ecuador","Guyana","Paraguay","Peru","Suriname","Uruguay","Venezuela"],"Oceania":["Australia","Fiji","Kiribati","Marshall Islands","Micronesia","Nauru","New Zealand","Palau","Papua New Guinea","Samoa","Solomon Islands","Tonga","Tuvalu","Vanuatu"]};
const isoMap={"Albania":"al","Andorra":"ad","Austria":"at","Belarus":"by","Belgium":"be","Bosnia and Herzegovina":"ba","Bulgaria":"bg","Croatia":"hr","Cyprus":"cy","Czechia":"cz","Denmark":"dk","Estonia":"ee","Finland":"fi","France":"fr","Germany":"de","Greece":"gr","Hungary":"hu","Iceland":"is","Ireland":"ie","Italy":"it","Latvia":"lv","Liechtenstein":"li","Lithuania":"lt","Luxembourg":"lu","Malta":"mt","Moldova":"md","Monaco":"mc","Montenegro":"me","Netherlands":"nl","North Macedonia":"mk","Norway":"no","Poland":"pl","Portugal":"pt","Romania":"ro","Russia":"ru","San Marino":"sm","Serbia":"rs","Slovakia":"sk","Slovenia":"si","Spain":"es","Sweden":"se","Switzerland":"ch","Turkey":"tr","Ukraine":"ua","United Kingdom":"gb","Vatican City":"va","European Union":"eu","Bahrain":"bh","Iran":"ir","Iraq":"iq","Israel":"il","Jordan":"jo","Kuwait":"kw","Lebanon":"lb","Oman":"om","Palestine":"ps","Qatar":"qa","Saudi Arabia":"sa","Syria":"sy","United Arab Emirates":"ae","Yemen":"ye","Afghanistan":"af","Armenia":"am","Azerbaijan":"az","Bangladesh":"bd","Bhutan":"bt","Brunei":"bn","Cambodia":"kh","China":"cn","Georgia":"ge","India":"in","Indonesia":"id","Japan":"jp","Kazakhstan":"kz","Kyrgyzstan":"kg","Laos":"la","Malaysia":"my","Maldives":"mv","Mongolia":"mn","Myanmar":"mm","Nepal":"np","North Korea":"kp","Pakistan":"pk","Philippines":"ph","Singapore":"sg","South Korea":"kr","Sri Lanka":"lk","Tajikistan":"tj","Thailand":"th","Timor-Leste":"tl","Turkmenistan":"tm","Uzbekistan":"uz","Vietnam":"vn","Algeria":"dz","Angola":"ao","Benin":"bj","Botswana":"bw","Burkina Faso":"bf","Burundi":"bi","Cabo Verde":"cv","Cameroon":"cm","Central African Republic":"cf","Chad":"td","Comoros":"km","Congo":"cg","Democratic Republic of the Congo":"cd","Côte d’Ivoire":"ci","Djibouti":"dj","Egypt":"eg","Equatorial Guinea":"gq","Eritrea":"er","Eswatini":"sz","Ethiopia":"et","Gabon":"ga","Gambia":"gm","Ghana":"gh","Guinea":"gn","Guinea-Bissau":"gw","Kenya":"ke","Lesotho":"ls","Liberia":"lr","Libya":"ly","Madagascar":"mg","Malawi":"mw","Mali":"ml","Mauritania":"mr","Mauritius":"mu","Morocco":"ma","Mozambique":"mz","Namibia":"na","Niger":"ne","Nigeria":"ng","Rwanda":"rw","São Tomé and Príncipe":"st","Senegal":"sn","Seychelles":"sc","Sierra Leone":"sl","Somalia":"so","South Africa":"za","South Sudan":"ss","Sudan":"sd","Tanzania":"tz","Togo":"tg","Tunisia":"tn","Uganda":"ug","Zambia":"zm","Zimbabwe":"zw","Antigua and Barbuda":"ag","Bahamas":"bs","Barbados":"bb","Belize":"bz","Canada":"ca","Costa Rica":"cr","Cuba":"cu","Dominica":"dm","Dominican Republic":"do","El Salvador":"sv","Grenada":"gd","Guatemala":"gt","Haiti":"ht","Honduras":"hn","Jamaica":"jm","Mexico":"mx","Nicaragua":"ni","Panama":"pa","Saint Kitts and Nevis":"kn","Saint Lucia":"lc","Saint Vincent and the Grenadines":"vc","Trinidad and Tobago":"tt","United States":"us","Argentina":"ar","Bolivia":"bo","Brazil":"br","Chile":"cl","Colombia":"co","Ecuador":"ec","Guyana":"gy","Paraguay":"py","Peru":"pe","Suriname":"sr","Uruguay":"uy","Venezuela":"ve","Australia":"au","Fiji":"fj","Kiribati":"ki","Marshall Islands":"mh","Micronesia":"fm","Nauru":"nr","New Zealand":"nz","Palau":"pw","Papua New Guinea":"pg","Samoa":"ws","Solomon Islands":"sb","Tonga":"to","Tuvalu":"tv","Vanuatu":"vu"};
const markets = {
  "European Union": {
    "authority": "European Union / EUR-Lex",
    "href": "https://eur-lex.europa.eu/eli/dir/2014/35/oj/eng"
  },
  "United Kingdom": {
    "authority": "UK Government / GOV.UK",
    "href": "https://www.gov.uk/government/publications/electrical-equipment-safety-regulations-2016/electrical-equipment-safety-regulations-2016-great-britain",
    "note": "Specify Great Britain or Northern Ireland. Ask the importer which documents and markings to check for this destination. The linked guidance covers Great Britain."
  },
  "Canada": {
    "authority": "Health Canada",
    "href": "https://www.canada.ca/en/health-canada/services/home-safety/electrical-products.html"
  },
  "India": {
    "authority": "Bureau of Indian Standards (BIS)",
    "href": "https://www.bis.gov.in/products-under-compulsory-certification-scheme-x/?lang=en",
    "note": "Share the product code and intended use. Ask the importer to check the current BIS notices and effective dates for that exact product."
  },
  "Saudi Arabia": {
    "authority": "Saudi Standards, Metrology and Quality Organization (SASO)",
    "href": "https://www.saso.gov.sa/en/eservices/pages/maineservicesdetails.aspx?serviceid=387"
  },
  "United Arab Emirates": {
    "authority": "UAE Ministry of Industry and Advanced Technology (MOIAT)",
    "href": "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products?search=ecas"
  },
  "United States": {
    "authority": "U.S. Occupational Safety and Health Administration (OSHA)",
    "href": "https://www.osha.gov/nationally-recognized-testing-laboratory-program/frequently-asked-questions",
    "note": "Ask the buyer for the installation location, product category and any listing or testing body specified in the contract."
  },
  "Australia": {
    "authority": "Electrical Equipment Safety System (EESS)",
    "href": "https://www.eess.gov.au/responsible-supplier/manufacturers-and-importers-responsible-suppliers/",
    "note": "Identify the state or territory, equipment type and local supplier. Ask whether the EESS guidance covers this model and use."
  }
};
const productCategories = {
  "Circuit Protection": [
    "dc-mcb",
    "ac-mcb",
    "smart-circuit-breaker",
    "dc-mccb",
    "fuse",
    "rccb",
    "rcbo"
  ],
  "Surge Protection": [
    "dc-spd",
    "ac-spd"
  ],
  "Switching & Control": [
    "ats",
    "voltage-protector",
    "contactor",
    "relay",
    "ssr"
  ],
  "Metering": [
    "energy-meter"
  ],
  "Solar & Energy Storage": [
    "combiner-box",
    "dc-isolator",
    "pv-connector",
    "battery-disconnect",
    "battery-fuse",
    "pv-cable"
  ],
  "Distribution & Connectivity": [
    "distribution-box",
    "terminal",
    "busbar",
    "cable-lug"
  ]
};
const coreProductIds=new Set(["smart-circuit-breaker","ac-mcb","ac-spd","ats","combiner-box","dc-mcb","dc-spd","energy-meter","voltage-protector"]);
const parameterDefs = {
  "dc-mcb": [
    {
      "key": "voltage",
      "label": "Rated DC voltage",
      "placeholder": "e.g. 1000 V DC"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 63 A"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "1P",
        "2P",
        "3P",
        "4P"
      ]
    },
    {
      "key": "breaking",
      "label": "Breaking capacity",
      "placeholder": "e.g. 6 kA"
    }
  ],
  "smart-circuit-breaker": [
    { "key": "model", "label": "Model code" },
    { "key": "function", "label": "Requested function", "type": "select", "options": ["Circuit protection and remote switching", "Remote switching only", "Confirm from the model documents"] },
    { "key": "module", "label": "Wireless module and revision" },
    { "key": "app", "label": "App name and version" },
    { "key": "ratings", "label": "Nameplate ratings" },
    { "key": "records", "label": "Requested supporting documents" }
  ],
  "ac-mcb": [
    {
      "key": "voltage",
      "label": "Rated voltage",
      "placeholder": "e.g. 230/400 V AC"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 32 A"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "1P",
        "1P+N",
        "2P",
        "3P",
        "3P+N",
        "4P"
      ]
    },
    {
      "key": "breaking",
      "label": "Breaking capacity",
      "placeholder": "e.g. 6 kA"
    },
    {
      "key": "curve",
      "label": "Trip curve",
      "type": "select",
      "options": [
        "B",
        "C",
        "D",
        "Other"
      ]
    }
  ],
  "dc-mccb": [
    {
      "key": "voltage",
      "label": "Rated DC voltage",
      "placeholder": "e.g. 500 V DC"
    },
    {
      "key": "current",
      "label": "Frame / rated current",
      "placeholder": "e.g. 250 A"
    },
    {
      "key": "breaking",
      "label": "Breaking capacity",
      "placeholder": "e.g. 25 kA"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "2P",
        "3P",
        "4P"
      ]
    }
  ],
  "fuse": [
    {
      "key": "voltage",
      "label": "Rated DC voltage",
      "placeholder": "e.g. 1500 V DC"
    },
    {
      "key": "current",
      "label": "Fuse current",
      "placeholder": "e.g. 20 A"
    },
    {
      "key": "size",
      "label": "Fuse size",
      "placeholder": "e.g. 10×38 mm"
    },
    {
      "key": "breaking",
      "label": "Breaking capacity",
      "placeholder": "e.g. 20 kA"
    }
  ],
  "dc-spd": [
    {
      "key": "ucpv",
      "label": "Ucpv / max PV voltage",
      "placeholder": "e.g. 1000 V DC"
    },
    {
      "key": "type",
      "label": "SPD type",
      "type": "select",
      "options": [
        "Type 1",
        "Type 2",
        "Type 1+2"
      ]
    },
    {
      "key": "in",
      "label": "Nominal discharge current (In)",
      "placeholder": "e.g. 20 kA"
    },
    {
      "key": "imax",
      "label": "Maximum discharge current (Imax)",
      "placeholder": "e.g. 40 kA"
    }
  ],
  "ac-spd": [
    {
      "key": "uc",
      "label": "Uc / max continuous voltage",
      "placeholder": "e.g. 275 V AC"
    },
    {
      "key": "type",
      "label": "SPD type",
      "type": "select",
      "options": [
        "Type 1",
        "Type 2",
        "Type 1+2"
      ]
    },
    {
      "key": "in",
      "label": "Nominal discharge current (In)",
      "placeholder": "e.g. 20 kA"
    },
    {
      "key": "imax",
      "label": "Maximum discharge current (Imax)",
      "placeholder": "e.g. 40 kA"
    }
  ],
  "ats": [
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 125 A"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "2P",
        "3P",
        "4P"
      ]
    },
    {
      "key": "class",
      "label": "Transfer class",
      "type": "select",
      "options": [
        "PC Class",
        "CB Class",
        "Not sure"
      ]
    },
    {
      "key": "source",
      "label": "Source configuration",
      "type": "select",
      "options": [
        "Utility + Generator",
        "Utility + Utility",
        "Other"
      ]
    }
  ],
  "voltage-protector": [
    {
      "key": "voltage",
      "label": "Rated voltage",
      "placeholder": "e.g. 230 V AC"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 63 A"
    },
    {
      "key": "over",
      "label": "Over-voltage setting",
      "placeholder": "e.g. 270 V"
    },
    {
      "key": "under",
      "label": "Under-voltage setting",
      "placeholder": "e.g. 170 V"
    },
    {
      "key": "delay",
      "label": "Reconnect delay",
      "placeholder": "e.g. 5 s"
    }
  ],
  "energy-meter": [
    {
      "key": "phase",
      "label": "Phase",
      "type": "select",
      "options": [
        "Single phase",
        "Three phase"
      ]
    },
    {
      "key": "voltage",
      "label": "Rated voltage",
      "placeholder": "e.g. 230 V"
    },
    {
      "key": "input",
      "label": "Current input",
      "placeholder": "e.g. 5(80)A or CT 5A"
    },
    {
      "key": "accuracy",
      "label": "Accuracy class",
      "placeholder": "e.g. Class 1"
    },
    {
      "key": "comm",
      "label": "Communication",
      "type": "select",
      "options": [
        "None",
        "RS485 / Modbus",
        "Wi-Fi",
        "Tuya / Smart",
        "Other"
      ]
    }
  ],
  "combiner-box": [
    {
      "key": "voltage",
      "label": "System DC voltage",
      "placeholder": "e.g. 1000 V DC"
    },
    {
      "key": "strings",
      "label": "PV string count",
      "placeholder": "e.g. 6 in / 1 out"
    },
    {
      "key": "isc",
      "label": "String Isc",
      "placeholder": "e.g. 15 A"
    },
    {
      "key": "fuse",
      "label": "Fuse rating",
      "placeholder": "e.g. 20 A"
    },
    {
      "key": "config",
      "label": "Protection configuration",
      "placeholder": "e.g. Fuse + SPD + isolator"
    }
  ],
  "dc-isolator": [
    {
      "key": "voltage",
      "label": "Rated DC voltage",
      "placeholder": "e.g. 1200 V DC"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 32 A"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "2P",
        "4P"
      ]
    },
    {
      "key": "category",
      "label": "Utilization category",
      "placeholder": "e.g. DC-PV2"
    }
  ],
  "pv-connector": [
    {
      "key": "voltage",
      "label": "Rated DC voltage",
      "placeholder": "e.g. 1500 V DC"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 30 A"
    },
    {
      "key": "cable",
      "label": "Cable cross-section",
      "placeholder": "e.g. 4–6 mm²"
    },
    {
      "key": "ip",
      "label": "IP rating",
      "placeholder": "e.g. IP68"
    }
  ],
  "distribution-box": [
    {
      "key": "ways",
      "label": "Ways / modules",
      "placeholder": "e.g. 12 ways"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 100 A"
    },
    {
      "key": "ip",
      "label": "IP rating",
      "placeholder": "e.g. IP65"
    },
    {
      "key": "material",
      "label": "Enclosure material",
      "type": "select",
      "options": [
        "Plastic",
        "Metal",
        "Other"
      ]
    }
  ],
  "contactor": [
    {
      "key": "current",
      "label": "Operational current",
      "placeholder": "e.g. 40 A"
    },
    {
      "key": "coil",
      "label": "Coil voltage",
      "placeholder": "e.g. 220 V AC"
    },
    {
      "key": "category",
      "label": "Utilization category",
      "placeholder": "e.g. AC-3"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "2P",
        "3P",
        "4P"
      ]
    }
  ],
  "relay": [
    {
      "key": "coil",
      "label": "Coil voltage",
      "placeholder": "e.g. 24 V DC"
    },
    {
      "key": "contact",
      "label": "Contact rating",
      "placeholder": "e.g. 10 A / 250 V AC"
    },
    {
      "key": "form",
      "label": "Contact form",
      "placeholder": "e.g. 2CO / DPDT"
    }
  ],
  "ssr": [
    {
      "key": "loadv",
      "label": "Load voltage",
      "placeholder": "e.g. 24–480 V AC"
    },
    {
      "key": "loadc",
      "label": "Load current",
      "placeholder": "e.g. 40 A"
    },
    {
      "key": "control",
      "label": "Control input",
      "placeholder": "e.g. 3–32 V DC"
    },
    {
      "key": "switching",
      "label": "Switching type",
      "type": "select",
      "options": [
        "Zero-cross",
        "Random turn-on",
        "Other"
      ]
    }
  ],
  "terminal": [
    {
      "key": "size",
      "label": "Conductor size",
      "placeholder": "e.g. 0.5–6 mm²"
    },
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 41 A"
    },
    {
      "key": "voltage",
      "label": "Rated voltage",
      "placeholder": "e.g. 800 V"
    },
    {
      "key": "mount",
      "label": "Mounting",
      "type": "select",
      "options": [
        "DIN rail",
        "Panel",
        "PCB",
        "Other"
      ]
    }
  ],
  "busbar": [
    {
      "key": "current",
      "label": "Rated current",
      "placeholder": "e.g. 125 A"
    },
    {
      "key": "size",
      "label": "Conductor size",
      "placeholder": "e.g. 2.5–16 mm²"
    },
    {
      "key": "sc",
      "label": "Short-circuit withstand",
      "placeholder": "If specified"
    },
    {
      "key": "mount",
      "label": "Mounting",
      "placeholder": "e.g. DIN rail"
    }
  ],
  "battery-disconnect": [
    {
      "key": "voltage",
      "label": "Battery voltage",
      "placeholder": "e.g. 48 V DC"
    },
    {
      "key": "current",
      "label": "Continuous current",
      "placeholder": "e.g. 250 A"
    },
    {
      "key": "poles",
      "label": "Poles",
      "type": "select",
      "options": [
        "1P",
        "2P",
        "4P"
      ]
    },
    {
      "key": "duty",
      "label": "Breaking / switching duty",
      "placeholder": "If known"
    }
  ],
  "battery-fuse": [
    {
      "key": "voltage",
      "label": "Rated DC voltage",
      "placeholder": "e.g. 500 V DC"
    },
    {
      "key": "current",
      "label": "Fuse current",
      "placeholder": "e.g. 200 A"
    },
    {
      "key": "class",
      "label": "Fuse class",
      "placeholder": "e.g. aR / gG / other"
    },
    {
      "key": "breaking",
      "label": "Breaking capacity",
      "placeholder": "If specified"
    }
  ],
  "pv-cable": [
    {
      "key": "size",
      "label": "Conductor size",
      "placeholder": "e.g. 4 mm²"
    },
    {
      "key": "voltage",
      "label": "Rated voltage",
      "placeholder": "e.g. 1.5 kV DC"
    },
    {
      "key": "temp",
      "label": "Temperature rating",
      "placeholder": "e.g. -40…90°C"
    },
    {
      "key": "color",
      "label": "Cable color",
      "type": "select",
      "options": [
        "Black",
        "Red",
        "Black + Red",
        "Other"
      ]
    }
  ],
  "cable-lug": [
    {
      "key": "size",
      "label": "Conductor size",
      "placeholder": "e.g. 35 mm²"
    },
    {
      "key": "stud",
      "label": "Stud size",
      "placeholder": "e.g. M8"
    },
    {
      "key": "material",
      "label": "Material",
      "type": "select",
      "options": [
        "Copper",
        "Tinned copper",
        "Aluminium",
        "Other"
      ]
    },
    {
      "key": "plating",
      "label": "Plating / finish",
      "placeholder": "If required"
    }
  ],
  "rccb": [
    {
      "key": "model",
      "label": "Order code"
    },
    {
      "key": "current",
      "label": "Rated current"
    },
    {
      "key": "residual",
      "label": "Residual current rating"
    },
    {
      "key": "poles",
      "label": "Pole arrangement"
    }
  ],
  "rcbo": [
    {
      "key": "model",
      "label": "Order code"
    },
    {
      "key": "current",
      "label": "Rated current"
    },
    {
      "key": "residual",
      "label": "Residual current rating"
    },
    {
      "key": "poles",
      "label": "Pole arrangement"
    }
  ]
};
const docs=[["Technical datasheet","Request","req"],["Exact model / ratings","Request","req"],["Available test reports","Check actual product","may"],["Existing certificates / marks","Check actual product","may"],["Label / marking artwork","Useful","req"],["Customer / tender requirement","Important","may"]];
const appMap={"Solar PV":[["PV / DC application fit","Confirm","warnb"],["System maximum voltage","Confirm","warnb"],["Outdoor / enclosure condition","Confirm","warnb"],["String architecture","Review","may"],["Project specification","Review","may"]],"Energy Storage":[["Battery system architecture","Confirm","warnb"],["Bidirectional / DC duty","Confirm","warnb"],["Fault current","Confirm","warnb"],["Thermal condition","Review","may"],["System integrator specification","Review","may"]],"Residential":[["Residential use scope","Confirm","warnb"],["Consumer-facing labeling","Review","may"],["Installation guide","Confirm","warnb"],["Distribution-board compatibility","Review","may"],["Local installer acceptance","Review","may"]],"Commercial":[["Commercial project scope","Confirm","warnb"],["Consultant specification","Review","may"],["Maintenance access","Review","may"],["Label language","Review","may"],["Documentation pack","Confirm","warnb"]],"Industrial":[["Industrial duty","Confirm","warnb"],["Ambient temperature","Confirm","warnb"],["Fault level","Confirm","warnb"],["Panel integration","Review","may"],["Factory / site acceptance needs","Review","may"]],"Power Distribution":[["Incoming / outgoing role","Review","may"],["Coordination with devices","Confirm","warnb"],["Assembly integration","Review","may"],["Short-circuit conditions","Confirm","warnb"],["Technical documents","Confirm","warnb"]]};
const buyerAdvice={"Distributor":"Prioritise certificate / mark availability, labels, packaging, importer documents and repeat-order consistency.","Panel Builder":"Prioritise ratings, panel integration, schematic compatibility, accessory fit and downstream documentation.","EPC / Installer":"Prioritise project specifications, drawings, test reports, installation conditions and consultant / owner approval.","OEM Brand Owner":"Prioritise private-label marking, certificate ownership, technical-file control and change management.","Project Contractor":"Prioritise tender requirements, approved makes, datasheets, sample approval, drawings and shipment documents.","End User":"Prioritise application suitability, installation, maintenance, warranty and local acceptance."};

exports.initMarketAccessAdvisor = function initMarketAccessAdvisor(root, onDraft = () => {}) {
  if (!root || root.dataset.tpkeleAdvisorInitialized === "1") return;
  root.dataset.tpkeleAdvisorInitialized = "1";
  // Only display labels are localized. Stable keys keep existing presets and shared URLs working.
  const ru = root.lang === "ru";
  const labels = ru ? require("./messages.ru.json") : {};
  const t = value => ru && Object.prototype.hasOwnProperty.call(labels, value) ? labels[value] : value;
  const regions = ru ? new Intl.DisplayNames(["ru"], { type: "region" }) : null;
  const countryName = name => regions ? regions.of(isoMap[name].toUpperCase()) : name;
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (node, type, handler) => node.addEventListener(type, handler, { signal });
  let countryChosen = false;
  let toastTimeout;
  const owns = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
const $=id=>root.querySelector(`#${id}`);
const buyerEl=$("buyer"),countryButton=$("countryButton"),countryMenu=$("countryMenu"),countryList=$("countryList"),countrySearch=$("countrySearch"),productButton=$("productButton"),productMenu=$("productMenu"),productList=$("productList"),productSearch=$("productSearch");
let selectedCountry="United States",selectedProduct="dc-mcb";
const parameterValues={};
function flagPath(country){return `/market-access/flags/${isoMap[country]||"eu"}.svg`}
function productCategory(id){for(const [cat,ids] of Object.entries(productCategories))if(ids.includes(id))return cat;return "Other"}
function currentApp(){return root.querySelector("#apps button.active")?.dataset.val||"Solar PV"}
function renderProductList(filter=""){const f=filter.trim().toLowerCase();productList.innerHTML="";Object.entries(productCategories).forEach(([cat,ids])=>{const hits=ids.filter(id=>{const p=products[id];return p&&(`${p.name} ${p.full} ${cat} ${t(p.name)} ${t(p.full)} ${t(cat)}`).toLowerCase().includes(f)});if(!hits.length)return;const h=document.createElement("div");h.className="product-group-title";h.textContent=t(cat);productList.appendChild(h);hits.forEach(id=>{const p=products[id],b=document.createElement("button");b.type="button";b.className="product-option"+(id===selectedProduct?" active":"");b.innerHTML=`<img class="product-icon" src="/market-access/icons/product.svg" alt=""><span class="product-copy"><strong>${t(p.name)}</strong><small>${t(p.full)}</small></span><span class="${coreProductIds.has(id)?"core-badge":"expand-badge"}">${coreProductIds.has(id)?t("CORE"):t("EXPAND")}</span>`;listen(b, "click",()=>{selectedProduct=id;productMenu.classList.remove("open");updateProductButton();renderParameters();update()});productList.appendChild(b)})})}
function updateProductButton(){const p=products[selectedProduct];$("selectedProductName").textContent=t(p.name);$("selectedProductCategory").textContent=t(productCategory(selectedProduct))}
listen(productButton, "click",()=>{productMenu.classList.toggle("open");countryMenu.classList.remove("open");if(productMenu.classList.contains("open")){productSearch.value="";renderProductList();productSearch.focus()}});listen(productSearch, "input",e=>renderProductList(e.target.value));
function renderCountryList(filter=""){const f=filter.trim().toLowerCase();countryList.innerHTML="";Object.entries(groups).forEach(([region,items])=>{const hits=items.filter(c=>c.toLowerCase().includes(f)||countryName(c).toLowerCase().replace(/ё/g,"е").includes(f.replace(/ё/g,"е")));if(!hits.length)return;const h=document.createElement("div");h.className="region-title";h.textContent=t(region);countryList.appendChild(h);hits.forEach(country=>{const b=document.createElement("button");b.type="button";b.className="country-option"+(country===selectedCountry?" active":"");b.innerHTML=`<img class="flagimg" src="${flagPath(country)}" alt=""><span>${countryName(country)}</span><span class="code">${(isoMap[country]||"").toUpperCase()}</span>`;listen(b, "click",()=>{countryChosen=true;selectedCountry=country;countryMenu.classList.remove("open");updateCountryButton();update()});countryList.appendChild(b)})})}
function updateCountryButton(){$("selectedFlag").src=flagPath(selectedCountry);$("selectedCountryName").textContent=countryName(selectedCountry)}
listen(countryButton, "click",()=>{countryMenu.classList.toggle("open");productMenu.classList.remove("open");if(countryMenu.classList.contains("open")){countrySearch.value="";renderCountryList();countrySearch.focus()}});listen(countrySearch, "input",e=>renderCountryList(e.target.value));listen(document, "click",e=>{if(!$("countrySelect").contains(e.target))countryMenu.classList.remove("open");if(!$("productSelect").contains(e.target))productMenu.classList.remove("open")});
function renderParameters(){const grid=$("parameterGrid"),defs=parameterDefs[selectedProduct]||[];grid.innerHTML="";if(!defs.length){grid.innerHTML='<div class="parameter-empty">'+t("No optional parameters configured.")+'</div>';return}defs.forEach(def=>{const wrap=document.createElement("label");wrap.className="parameter-field";const lab=document.createElement("span");lab.textContent=t(def.label);wrap.appendChild(lab);let ctl;if(def.type==="select"){ctl=document.createElement("select");const blank=document.createElement("option");blank.value="";blank.textContent=t("Select...");ctl.appendChild(blank);(def.options||[]).forEach(opt=>{const o=document.createElement("option");o.value=opt;o.textContent=t(opt);ctl.appendChild(o)})}else{ctl=document.createElement("input");ctl.placeholder=t(def.placeholder||"Enter value")}ctl.dataset.paramKey=def.key;ctl.value=(parameterValues[selectedProduct]||{})[def.key]||"";listen(ctl, "input",()=>{parameterValues[selectedProduct]=parameterValues[selectedProduct]||{};parameterValues[selectedProduct][def.key]=ctl.value;updateProjectContext()});listen(ctl, "change",()=>{parameterValues[selectedProduct]=parameterValues[selectedProduct]||{};parameterValues[selectedProduct][def.key]=ctl.value;updateProjectContext()});wrap.appendChild(ctl);grid.appendChild(wrap)})}
function badge(t,c){return `<span class="badge ${c}">${t}</span>`}function renderList(id,rows){const el=$(id);el.innerHTML="";rows.forEach(r=>{const li=document.createElement("li");li.innerHTML=`<span>${t(r[0])}</span>${badge(t(r[1]),r[2])}`;el.appendChild(li)})}

  function updateProjectContext() {
    const values = parameterValues[selectedProduct] || {};
    const params = parameterDefs[selectedProduct]
      .filter(({ key }) => values[key])
      .map(({ key, label, type }) => t(label) + ": " + (type === "select" ? t(values[key]) : values[key]));
    $("projectContext").textContent = params.join(" · ") || t("Add optional product details to include them in your inquiry.");
    onDraft({
      product: products[selectedProduct].name,
      message: [
        t(products[selectedProduct].request || "Please confirm which documents are available for the selected product."),
        t("Destination") + ": " + countryName(selectedCountry),
        t("Application") + ": " + t(currentApp()),
        t("Buyer") + ": " + t(buyerEl.value),
        ...params,
        t("Model and project requirements") + ": ",
      ].join("\n"),
    });
  }

  // Only controlled selections belong in the share link. Leave buyer input in the local form.
  function syncUrl() {
    const query = new URLSearchParams({
      product: selectedProduct, market: selectedCountry, application: currentApp(), buyer: buyerEl.value,
    });
    history.replaceState(history.state, "", location.pathname + "?" + query + location.hash);
  }

  function update() {
    const p = products[selectedProduct];
    const country = countryName(selectedCountry);
    const source = markets[selectedCountry];
    const app = currentApp();
    const buyer = buyerEl.value;
    $("chipFlag").src = $("sumMarketFlag").src = flagPath(selectedCountry);
    $("marketChip").textContent = country + " · " + t(app);
    $("title").textContent = t(p.name) + (ru ? " · " : " for ") + country;
    $("subtitle").textContent = ru ? "Подготовьте запрос документов на изделие «" + t(p.full) + "»." : "Prepare a document request for your " + p.full + ".";
    $("sumProduct").textContent = t(p.name);
    $("sumMarketName").textContent = country;
    $("sumApp").textContent = t(app);
    $("sumBuyer").textContent = t(buyer);
    $("stdTitle").textContent = t(p.std);
    $("stdDesc").textContent = t(p.stdDesc);
    $("marketLayer").textContent = country;
    $("marketLayerDesc").textContent = t(source?.note) || t("Ask your importer or local authority to check the product category, intended use and current rules for this destination.");
    $("certTitle").textContent = t("Check the exact order code");
    $("certDesc").textContent = t("Ask which documents cover the selected model, manufacturer and ratings. Verify the scope and dates with the issuer.");
    $("certTag").textContent = t("Confirmation needed");
    $("stateText").textContent = source ? t("Reference available") : t("Market check needed");
    $("conclusion").textContent = t("Verify before ordering");
    $("conclusionText").textContent = source
      ? t("Confirm current requirements with the importer. This checklist does not establish product approval or an exemption.")
      : t("No local assessment is available here. Confirm the applicable requirements with the destination authority.");
    $("sourceTitle").textContent = source ? t("Official reference") : t("Local reference needed");
    $("sourceAuthority").textContent = t(source?.authority) || t("Confirm with the importer");
    $("evidenceText").textContent = source
      ? t("Check the latest publication and the scope for your specific application before relying on this reference.")
      : t("Request the current local source and confirm which models it covers.");
    const link = $("sourceLink");
    link.hidden = !source;
    link.style.display = source ? "inline-flex" : "none";
    if (source) {
      link.href = source.href;
      link.textContent = t("Open official reference ↗");
    } else {
      link.removeAttribute("href");
      link.textContent = "";
    }
    $("buyerAdvice").textContent = t(buyerAdvice[buyer]) || "";
    renderList("docList", selectedProduct === "smart-circuit-breaker" ? [
      ["Model code and nameplate photo", "Request", "req"],
      ["Protection functions and test evidence", "Check scope", "may"],
      ["Wireless module code and revision", "Confirm", "warnb"],
      ["App version and gateway details", "Confirm", "warnb"],
      ["Documents for the finished device", "Request", "req"],
      ["Separate module records", "Check scope", "may"],
    ] : docs);
    renderList("pointList", p.points.map(x => [x, "Confirm", "warnb"]));
    renderList("appList", appMap[app] || []);
    $("related").replaceChildren(...p.related.map(name => {
      const el = document.createElement("span");
      el.textContent = t(name);
      return el;
    }));
    if (p.href) {
      const models = document.createElement("a");
      models.className = "official-link";
      models.href = (location.pathname.startsWith("/ru/") ? "/ru" : "") + p.href;
      models.textContent = t("Compare Wi-Fi circuit breaker models →");
      $("related").prepend(models);
    }
    $("ctaText").textContent = ru
      ? "Проверьте запрос («" + t(p.name) + "», " + country + ") и уточните сведения перед отправкой."
      : "Review a draft for " + p.name + " in " + country + ". Edit the details before sending.";
    updateProjectContext();
    syncUrl();
  }

listen(buyerEl, "change",update);root.querySelectorAll("#apps button").forEach(b=>listen(b, "click",()=>{root.querySelectorAll("#apps button").forEach(x=>x.classList.remove("active"));b.classList.add("active");update()}));root.querySelectorAll(".tab").forEach(b=>listen(b, "click",()=>{root.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));root.querySelectorAll(".panelx").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.tab).classList.add("active")}));
const presets={"eu-mcb":{p:"ac-mcb",m:"European Union",a:"Residential",b:"Distributor"},"ca-meter":{p:"energy-meter",m:"Canada",a:"Commercial",b:"Distributor"},"in-mcb":{p:"ac-mcb",m:"India",a:"Industrial",b:"Panel Builder"},"sa-dcmcb":{p:"dc-mcb",m:"Saudi Arabia",a:"Solar PV",b:"Distributor"}};root.querySelectorAll("[data-preset]").forEach(btn=>listen(btn, "click",()=>{const x=presets[btn.dataset.preset];selectedProduct=x.p;countryChosen=true;selectedCountry=x.m;buyerEl.value=x.b;root.querySelectorAll("#apps button").forEach(a=>a.classList.toggle("active",a.dataset.val===x.a));updateProductButton();updateCountryButton();renderParameters();update()}));

  listen($("copy"), "click", async () => {
    let message = t("Selection link copied. Optional fields stay private.");
    try { await navigator.clipboard.writeText(location.href); }
    catch { message = t("Copy the link from your address bar."); }
    if (signal.aborted) return;
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
  });
  listen($("print"), "click", () => window.print());

  const q = new URLSearchParams(location.search);
  const product = q.get("product");
  const family = product === "pv-combiner-box" ? "combiner-box" : product;
  const market = q.get("market");
  const app = q.get("application");
  const buyer = q.get("buyer");
  if (owns(products, family)) selectedProduct = family;
  if (owns(isoMap, market)) selectedCountry = market;
  const appName = app === "solar-pv" ? "Solar PV" : app;
  if (owns(appMap, appName)) {
    root.querySelectorAll("#apps button").forEach(b => b.classList.toggle("active", b.dataset.val === appName));
  }
  if (owns(buyerAdvice, buyer)) buyerEl.value = buyer;
  if (!market && typeof fetch === "function") {
    fetch("/api/detect-country", { signal }).then(res => res.json()).then(data => {
      if (!signal.aborted && !countryChosen && owns(isoMap, data.mappedCountry)) {
        selectedCountry = data.mappedCountry;
        updateCountryButton();
        update();
      }
    }).catch(() => {});
  }
  updateProductButton();
  updateCountryButton();
  renderProductList();
  renderCountryList();
  renderParameters();
  update();
  return () => {
    controller.abort();
    clearTimeout(toastTimeout);
    root.dataset.tpkeleAdvisorInitialized = "0";
  };
};
