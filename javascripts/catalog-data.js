window.WOT_CATALOG = {
    schemaVersion: 2,

    tankTypes: [
    "Light Tank",
    "Medium Tank",
    "Heavy Tank",
    "Tank Destroyer",
    "SPG"
    ],

    tanks: [
    {
        id: 1,
        wave: 1,
        name: "SU-100",
        tankType: "Tank Destroyer",
        nation: "Soviet",
        points: 51,
        tier: 6,
        firepower: 6,
        survivability: 2,
        mobility: 2,
        initiative: 3,
        hitPoints: [1, 1, 1, 2],
        abilities: ["Assault Gun", "Light Flank"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Driver", "Loader"]
    },
    {
        id: 2,
        wave: 1,
        name: "Valentine",
        tankType: "Light Tank",
        nation: "British",
        points: 33,
        tier: 4,
        firepower: 4,
        survivability: 1,
        mobility: 1,
        initiative: 4,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Arrow Shot", "Fortress"],
        crew: [["Commander", "Gunner", "Radio Operator"], "Driver", "Loader"]
    },
    {
        id: 3,
        wave: 1,
        name: "M3 Lee",
        tankType: "Medium Tank",
        nation: "American",
        points: 33,
        tier: 4,
        firepower: 4,
        survivability: 1,
        mobility: 2,
        initiative: 4,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun"],
        crew: ["Commander", "Gunner", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 4,
        wave: 1,
        name: "StuG III Ausf. G",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 38,
        tier: 5,
        firepower: 4,
        survivability: 2,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun", "Light Flank"],
        crew: ["Commander", "Driver", "Gunner", ["Loader", "Radio Operator"]]
    },
    {
        id: 5,
        wave: 2,
        name: "M4A1 Sherman",
        tankType: "Medium Tank",
        nation: "American",
        points: 37,
        tier: 4,
        firepower: 4,
        survivability: 1,
        mobility: 2,
        initiative: 6,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 6,
        wave: 2,
        name: "Cromwell",
        tankType: "Medium Tank",
        nation: "British",
        points: 47,
        tier: 6,
        firepower: 4,
        survivability: 1,
        mobility: 3,
        initiative: 8,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 7,
        wave: 2,
        name: "Pz. Kpfw. IV Ausf. H",
        tankType: "Medium Tank",
        nation: "German",
        points: 35,
        tier: 5,
        firepower: 4,
        survivability: 1,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 8,
        wave: 2,
        name: "T-34",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 40,
        tier: 5,
        firepower: 4,
        survivability: 1,
        mobility: 3,
        initiative: 6,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: [["Commander", "Gunner"], "Radio Operator", "Driver", "Loader"]
    },
    {
        id: 9,
        wave: 3,
        name: "Sherman VC Firefly",
        tankType: "Medium Tank",
        nation: "British",
        points: 54,
        tier: 6,
        firepower: 6,
        survivability: 1,
        mobility: 2,
        initiative: 6,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 10,
        wave: 3,
        name: "KV-1S",
        tankType: "Heavy Tank",
        nation: "Soviet",
        points: 43,
        tier: 5,
        firepower: 4,
        survivability: 2,
        mobility: 2,
        initiative: 4,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Radio Operator", "Driver", "Loader"]
    },
    {
        id: 11,
        wave: 3,
        name: "M10 Wolverine",
        tankType: "Tank Destroyer",
        nation: "American",
        points: 37,
        tier: 5,
        firepower: 4,
        survivability: 1,
        mobility: 2,
        initiative: 6,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Driver", "Gunner", "Radio Operator", "Loader"]
    },
    {
        id: 12,
        wave: 3,
        name: "Pz. Kpfw. III Ausf. J",
        tankType: "Medium Tank",
        nation: "German",
        points: 30,
        tier: 4,
        firepower: 3,
        survivability: 0,
        mobility: 3,
        initiative: 8,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 13,
        wave: 4,
        name: "IS-2",
        tankType: "Heavy Tank",
        nation: "Soviet",
        points: 73,
        tier: 7,
        firepower: 6,
        survivability: 2,
        mobility: 2,
        initiative: 3,
        hitPoints: [1, 2, 2, 2],
        abilities: ["Big Gun", "Fortress"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Driver", "Loader"]
    },
    {
        id: 14,
        wave: 4,
        name: "M26 Pershing",
        tankType: "Medium Tank",
        nation: "American",
        points: 71,
        tier: 8,
        firepower: 6,
        survivability: 2,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 2, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 15,
        wave: 4,
        name: "Tiger I",
        tankType: "Heavy Tank",
        nation: "German",
        points: 65,
        tier: 7,
        firepower: 5,
        survivability: 2,
        mobility: 2,
        initiative: 4,
        hitPoints: [2, 2, 2, 2],
        abilities: ["Fortress"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 16,
        wave: 4,
        name: "Comet",
        tankType: "Medium Tank",
        nation: "British",
        points: 67,
        tier: 7,
        firepower: 5,
        survivability: 2,
        mobility: 3,
        initiative: 6,
        hitPoints: [1, 2, 2, 2],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 17,
        wave: 5,
        name: "M4A1 Sherman (76mm)",
        tankType: "Medium Tank",
        nation: "American",
        points: 37,
        tier: 5,
        firepower: 5,
        survivability: 1,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 18,
        wave: 5,
        name: "Panther",
        tankType: "Medium Tank",
        nation: "German",
        points: 64,
        tier: 7,
        firepower: 5,
        survivability: 2,
        mobility: 3,
        initiative: 5,
        hitPoints: [1, 2, 2, 2],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 19,
        wave: 5,
        name: "ISU-152",
        tankType: "Tank Destroyer",
        nation: "Soviet",
        points: 57,
        tier: 8,
        firepower: 5,
        survivability: 2,
        mobility: 2,
        initiative: 2,
        hitPoints: [1, 2, 2, 2],
        abilities: ["Assault Gun", "Big Gun", "Fortress"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Driver", "Loader", "Loader"]
    },
    {
        id: 20,
        wave: 5,
        name: "Churchill VII",
        tankType: "Heavy Tank",
        nation: "British",
        points: 49,
        tier: 6,
        firepower: 4,
        survivability: 3,
        mobility: 1,
        initiative: 5,
        hitPoints: [1, 1, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 21,
        wave: 6,
        name: "M24 Chaffee",
        tankType: "Light Tank",
        nation: "American",
        points: 37,
        tier: 5,
        firepower: 4,
        survivability: 0,
        mobility: 3,
        initiative: 7,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 22,
        wave: 6,
        name: "Crusader",
        tankType: "Light Tank",
        nation: "British",
        points: 37,
        tier: 6,
        firepower: 4,
        survivability: 0,
        mobility: 3,
        initiative: 7,
        hitPoints: [1, 1, 1, 2],
        abilities: ["Arrow Shot"],
        crew: [["Commander", "Radio Operator"], ["Gunner", "Loader"], "Driver"]
    },
    {
        id: 23,
        wave: 6,
        name: "Jagdpanzer 38(T) Hetzer",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 32,
        tier: 4,
        firepower: 4,
        survivability: 1,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 0, 1, 1],
        abilities: ["Assault Gun"],
        crew: [["Commander", "Radio Operator"], "Driver", "Gunner", "Loader"]
    },
    {
        id: 24,
        wave: 6,
        name: "T-70",
        tankType: "Light Tank",
        nation: "Soviet",
        points: 29,
        tier: 3,
        firepower: 3,
        survivability: 0,
        mobility: 2,
        initiative: 6,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: [["Commander", "Gunner", "Radio Operator", "Loader"], "Driver"]
    },
    {
        id: 25,
        wave: 7,
        name: "Tiger II",
        tankType: "Heavy Tank",
        nation: "German",
        points: 84,
        tier: 8,
        firepower: 6,
        survivability: 3,
        mobility: 2,
        initiative: 4,
        hitPoints: [2, 2, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 26,
        wave: 7,
        name: "Challenger",
        tankType: "Tank Destroyer",
        nation: "British",
        points: 73,
        tier: 7,
        firepower: 6,
        survivability: 2,
        mobility: 3,
        initiative: 6,
        hitPoints: [1, 2, 2, 1],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", "Loader", ["Loader", "Radio Operator"]]
    },
    {
        id: 27,
        wave: 7,
        name: "M4A3E8 Sherman",
        tankType: "Medium Tank",
        nation: "American",
        points: 45,
        tier: 6,
        firepower: 5,
        survivability: 1,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 28,
        wave: 7,
        name: "T-34-85",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 49,
        tier: 6,
        firepower: 5,
        survivability: 1,
        mobility: 3,
        initiative: 5,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 29,
        wave: 8,
        name: "Hummel",
        tankType: "SPG",
        nation: "German",
        points: 30,
        tier: 6,
        firepower: 7,
        survivability: 0,
        mobility: 2,
        initiative: 1,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun", "High Explosive"],
        crew: ["Commander", "Radio Operator", "Driver", "Gunner", "Loader", "Loader"]
    },
    {
        id: 30,
        wave: 8,
        name: "SU-122A",
        tankType: "SPG",
        nation: "Soviet",
        points: 30,
        tier: 5,
        firepower: 7,
        survivability: 0,
        mobility: 2,
        initiative: 1,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun", "High Explosive"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 31,
        wave: 8,
        name: "M7 Priest",
        tankType: "SPG",
        nation: "American",
        points: 25,
        tier: 3,
        firepower: 6,
        survivability: 0,
        mobility: 2,
        initiative: 1,
        hitPoints: [1, 0, 1, 1],
        abilities: ["Assault Gun", "High Explosive"],
        crew: ["Commander", "Gunner", "Loader", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 32,
        wave: 8,
        name: "Sexton II",
        tankType: "SPG",
        nation: "British",
        points: 22,
        tier: 3,
        firepower: 5,
        survivability: 0,
        mobility: 2,
        initiative: 1,
        hitPoints: [1, 0, 1, 1],
        abilities: ["Assault Gun", "High Explosive"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader", "Loader"]
    },
    {
        id: 33,
        wave: 8,
        name: "SU-76M",
        tankType: "Tank Destroyer",
        nation: "Soviet",
        points: 28,
        tier: 4,
        firepower: 4,
        survivability: 0,
        mobility: 2,
        initiative: 3,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun"],
        crew: ["Commander", "Gunner", ["Loader", "Radio Operator"], "Driver"]
    },
    {
        id: 34,
        wave: 9,
        name: "Jagdtiger",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 107,
        tier: 9,
        firepower: 7,
        survivability: 4,
        mobility: 2,
        initiative: 2,
        hitPoints: [2, 3, 3, 2],
        abilities: ["Assault Gun", "Big Gun", "Light Flank"],
        crew: ["Commander", "Radio Operator", "Driver", "Gunner", "Loader", "Loader"]
    },
    {
        id: 35,
        wave: 9,
        name: "M18 Hellcat",
        tankType: "Tank Destroyer",
        nation: "American",
        points: 41,
        tier: 6,
        firepower: 5,
        survivability: 0,
        mobility: 3,
        initiative: 8,
        hitPoints: [1, 1, 1, 1],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 36,
        wave: 9,
        name: "Archer",
        tankType: "Tank Destroyer",
        nation: "British",
        points: 28,
        tier: 5,
        firepower: 5,
        survivability: 0,
        mobility: 1,
        initiative: 2,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun"],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 37,
        wave: 9,
        name: "SU-85",
        tankType: "Tank Destroyer",
        nation: "Soviet",
        points: 40,
        tier: 5,
        firepower: 5,
        survivability: 1,
        mobility: 3,
        initiative: 3,
        hitPoints: [1, 1, 1, 1],
        abilities: ["Assault Gun"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 38,
        wave: 10,
        name: "T26E4 Super Pershing",
        tankType: "Medium Tank",
        nation: "American",
        points: 84,
        tier: 8,
        firepower: 6,
        survivability: 3,
        mobility: 2,
        initiative: 4,
        hitPoints: [2, 2, 2, 2],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 39,
        wave: 10,
        name: "T-54",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 105,
        tier: 9,
        firepower: 6,
        survivability: 3,
        mobility: 3,
        initiative: 6,
        hitPoints: [2, 2, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 40,
        wave: 10,
        name: "Nashorn",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 37,
        tier: 6,
        firepower: 6,
        survivability: 0,
        mobility: 2,
        initiative: 3,
        hitPoints: [1, 1, 1, 2],
        abilities: ["Assault Gun"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 41,
        wave: 10,
        name: "Churchill I",
        tankType: "Heavy Tank",
        nation: "British",
        points: 33,
        tier: 5,
        firepower: 4,
        survivability: 2,
        mobility: 1,
        initiative: 4,
        hitPoints: [1, 1, 2, 2],
        abilities: ["High Explosive"],
        crew: [["Commander", "Radio Operator"], "Driver", "Gunner", "Gunner", "Loader"]
    },
    {
        id: 42,
        wave: 11,
        name: "Achilles",
        tankType: "Tank Destroyer",
        nation: "British",
        points: 51,
        tier: 6,
        firepower: 6,
        survivability: 1,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 43,
        wave: 11,
        name: "Jagdpanther",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 68,
        tier: 7,
        firepower: 6,
        survivability: 2,
        mobility: 3,
        initiative: 4,
        hitPoints: [1, 2, 2, 1],
        abilities: ["Assault Gun"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 44,
        wave: 11,
        name: "Loza's M4-A2 Sherman",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 55,
        tier: 6,
        firepower: 5,
        survivability: 1,
        mobility: 3,
        initiative: 6,
        hitPoints: [1, 1, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 45,
        wave: 11,
        name: "M4A3E2 Sherman Jumbo",
        tankType: "Medium Tank",
        nation: "American",
        points: 44,
        tier: 6,
        firepower: 4,
        survivability: 2,
        mobility: 2,
        initiative: 5,
        hitPoints: [1, 1, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader"]
    },
    {
        id: 46,
        wave: 12,
        name: "Maus",
        tankType: "Heavy Tank",
        nation: "German",
        points: 128,
        tier: 10,
        firepower: 7,
        survivability: 4,
        mobility: 1,
        initiative: 4,
        hitPoints: [3, 3, 3, 3],
        abilities: ["Big Gun"],
        crew: ["Commander", "Gunner", "Loader", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 47,
        wave: 12,
        name: "IS-3",
        tankType: "Heavy Tank",
        nation: "Soviet",
        points: 88,
        tier: 8,
        firepower: 6,
        survivability: 4,
        mobility: 2,
        initiative: 3,
        hitPoints: [2, 2, 2, 2],
        abilities: ["Big Gun"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 48,
        wave: 12,
        name: "T29",
        tankType: "Heavy Tank",
        nation: "American",
        points: 66,
        tier: 7,
        firepower: 5,
        survivability: 3,
        mobility: 2,
        initiative: 4,
        hitPoints: [1, 2, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Loader", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 49,
        wave: 12,
        name: "Centurion Mk. I",
        tankType: "Medium Tank",
        nation: "British",
        points: 67,
        tier: 8,
        firepower: 5,
        survivability: 2,
        mobility: 2,
        initiative: 7,
        hitPoints: [1, 2, 2, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 50,
        wave: 13,
        name: "E-100",
        tankType: "Heavy Tank",
        nation: "German",
        points: 149,
        tier: 10,
        firepower: 7,
        survivability: 4,
        mobility: 2,
        initiative: 4,
        hitPoints: [3, 3, 3, 3],
        abilities: ["Big Gun"],
        crew: ["Commander", "Radio Operator", "Driver", "Gunner", "Loader", "Loader"]
    },
    {
        id: 51,
        wave: 13,
        name: "T-62A",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 126,
        tier: 10,
        firepower: 7,
        survivability: 3,
        mobility: 2,
        initiative: 7,
        hitPoints: [2, 2, 3, 3],
        abilities: [],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 52,
        wave: 13,
        name: "T95",
        tankType: "Tank Destroyer",
        nation: "American",
        points: 87,
        tier: 9,
        firepower: 6,
        survivability: 4,
        mobility: 1,
        initiative: 2,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Assault Gun"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 53,
        wave: 13,
        name: "Tortoise",
        tankType: "Tank Destroyer",
        nation: "British",
        points: 78,
        tier: 9,
        firepower: 6,
        survivability: 3,
        mobility: 1,
        initiative: 3,
        hitPoints: [2, 3, 2, 3],
        abilities: ["Assault Gun", "Fortress"],
        crew: ["Commander", "Gunner", "Driver", "Radio Operator", "Loader", "Loader"]
    },
    {
        id: 54,
        wave: 14,
        name: "M103",
        tankType: "Heavy Tank",
        nation: "American",
        points: 118,
        tier: 9,
        firepower: 7,
        survivability: 4,
        mobility: 2,
        initiative: 4,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Light Flank"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Loader", "Driver"]
    },
    {
        id: 55,
        wave: 14,
        name: "IS-7",
        tankType: "Heavy Tank",
        nation: "Soviet",
        points: 172,
        tier: 10,
        firepower: 7,
        survivability: 4,
        mobility: 3,
        initiative: 5,
        hitPoints: [2, 3, 3, 3],
        abilities: ["Big Gun"],
        crew: ["Commander", "Gunner", ["Loader", "Radio Operator"], "Loader", "Driver"]
    },
    {
        id: 56,
        wave: 14,
        name: "Rheinmetall Skorpion",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 67,
        tier: 8,
        firepower: 7,
        survivability: 0,
        mobility: 3,
        initiative: 6,
        hitPoints: [2, 2, 1, 2],
        abilities: ["Big Gun"],
        crew: [["Commander", "Loader"], "Driver", "Radio Operator", "Gunner"]
    },
    {
        id: 57,
        wave: 14,
        name: "Charioteer",
        tankType: "Tank Destroyer",
        nation: "British",
        points: 47,
        tier: 8,
        firepower: 6,
        survivability: 0,
        mobility: 3,
        initiative: 4,
        hitPoints: [1, 2, 1, 2],
        abilities: [],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 58,
        wave: 15,
        name: "Jagdpanzer E-100",
        tankType: "Tank Destroyer",
        nation: "German",
        points: 130,
        tier: 10,
        firepower: 8,
        survivability: 4,
        mobility: 2,
        initiative: 2,
        hitPoints: [2, 2, 3, 3],
        abilities: ["Assault Gun", "Big Gun", "Light Flank"],
        crew: ["Commander", "Gunner", "Loader", "Loader", "Driver", "Radio Operator"]
    },
    {
        id: 59,
        wave: 15,
        name: "M48A5 Patton",
        tankType: "Medium Tank",
        nation: "American",
        points: 139,
        tier: 10,
        firepower: 7,
        survivability: 4,
        mobility: 2,
        initiative: 6,
        hitPoints: [2, 2, 3, 3],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 60,
        wave: 15,
        name: "Conqueror",
        tankType: "Heavy Tank",
        nation: "British",
        points: 108,
        tier: 9,
        firepower: 6,
        survivability: 4,
        mobility: 2,
        initiative: 5,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 61,
        wave: 15,
        name: "T-10",
        tankType: "Heavy Tank",
        nation: "Soviet",
        points: 101,
        tier: 9,
        firepower: 6,
        survivability: 3,
        mobility: 2,
        initiative: 5,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Big Gun"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 62,
        wave: 16,
        name: "FV215b (183)",
        tankType: "Tank Destroyer",
        nation: "British",
        points: 155,
        tier: 10,
        firepower: 8,
        survivability: 4,
        mobility: 2,
        initiative: 4,
        hitPoints: [2, 2, 3, 3],
        abilities: ["Big Gun", "Light Flank"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Driver", "Loader", "Loader"]
    },
    {
        id: 63,
        wave: 16,
        name: "T57 Heavy Tank",
        tankType: "Heavy Tank",
        nation: "American",
        points: 130,
        tier: 10,
        firepower: 7,
        survivability: 3,
        mobility: 2,
        initiative: 5,
        hitPoints: [2, 2, 3, 3],
        abilities: [],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 64,
        wave: 16,
        name: "Leopard 1",
        tankType: "Medium Tank",
        nation: "German",
        points: 120,
        tier: 10,
        firepower: 7,
        survivability: 2,
        mobility: 3,
        initiative: 8,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Light Flank"],
        crew: [["Commander", "Radio Operator"], "Gunner", "Driver", "Loader"]
    },
    {
        id: 65,
        wave: 16,
        name: "T-54 First Prototype",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 87,
        tier: 8,
        firepower: 6,
        survivability: 3,
        mobility: 2,
        initiative: 6,
        hitPoints: [1, 2, 2, 2],
        abilities: [],
        crew: [["Commander", "Radio Operator"], "Gunner", "Loader", "Driver"]
    },
    {
        id: 66,
        wave: 17,
        name: "T-44",
        tankType: "Medium Tank",
        nation: "Soviet",
        points: 75,
        tier: 8,
        firepower: 5,
        survivability: 2,
        mobility: 3,
        initiative: 6,
        hitPoints: [1, 2, 2, 2],
        abilities: ["Fortress"],
        crew: ["Commander", "Gunner", ["Loader", "Radio Operator"],  "Driver"]
    },
    {
        id: 67,
        wave: 17,
        name: "AMX 30 B",
        tankType: "Medium Tank",
        nation: "French",
        points: 115,
        tier: 10,
        firepower: 7,
        survivability: 2,
        mobility: 3,
        initiative: 7,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Light Flank"],
        crew: ["Commander", "Gunner", "Driver", ["Loader", "Radio Operator"]]
    },
    {
        id: 68,
        wave: 17,
        name: "STRV 103B",
        tankType: "Tank Destroyer",
        nation: "Swedish",
        points: 94,
        tier: 10,
        firepower: 8,
        survivability: 2,
        mobility: 2,
        initiative: 4,
        hitPoints: [2, 2, 2, 3],
        abilities: ["Assault Gun", "Light Flank"],
        crew: ["Commander", ["Driver", "Gunner"], ["Radio Operator", "Loader"]]
    }
    ],
    
    upgrades: [
    {
        id: 1, name: "Ford GAA", points: 2, type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [], restrictions: { allOf: [{ type: "tank", value: "Achilles" }] },
        removeAbilities: [], availability: "Achilles", unique: 0
    },
    {
        id: 2, name: "OQF 17-PDR AT Gun Mk V", points: -6, type: "Gun",
        effect: "-1 Firepower",
        modifiers: [{ stat: "firepower", value: -1 }],
        abilities: [], restrictions: { allOf: [{ type: "tank", value: "Achilles" }] },
        removeAbilities: [], availability: "Achilles", unique: 0
    },
    {
        id: 3, name: "Commanders Vision System", points: 6, type: "Equipment",
        effect: "When shooting at a tank in cover, before assembling the defence dice pool, roll a die. On a Hit, the defending tank does not gain the In Cover bonus for the rest of this phase.",
        modifiers: [],
        abilities: [{ id: "ignore_cover_bonus_on_hit", trigger: "before_defence_dice", success: "hit", target: "defending_tank", duration: "rest_of_phase" }],
        restrictions: { allOf: [{ type: "tankType", value: "light" }] },
        removeAbilities: [], availability: ["M24 Chaffee", "T-70"], unique: 0
    },
    {
        id: 4, name: "Improved Communications", points: 4, type: "Equipment",
        effect: "+2 Initiative during the Movement Phase. Tanks in this platoon that have a lower base Initiative than this tank gain +2 Initiative during the Shooting Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "platoon_initiative_bonus", value: 2, stat: "initiative", phase: "shooting", target: "friendly_tanks", condition: "lower_base_initiative_than_owner" }],
        restrictions: { allOf: [{ type: "tankType", value: "light" }] },
        removeAbilities: [], availability: ["Crusader", "M24 Chaffee"], unique: 0
    },
    {
        id: 5, name: "Improved Rotation Mechanism", points: 3, type: "Equipment",
        effect: "+2 Initiative during the Movement Phase. +1 Initiative during the Shooting Phase.",
        modifiers: [
            { stat: "initiative", value: 2, phase: "movement" },
            { stat: "initiative", value: 1, phase: "shooting" }
        ],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tankType", value: "tank_destroyer" },
                { type: "tankType", value: "medium" },
                { type: "tankType", value: "artillery" }
            ]
        },
        removeAbilities: [], availability: ["Jagdpanzer 38(T) Hetzer", "Challenger", "T26E4 Super Pershing", "Loza's M4-A2 Sherman", "Charioteer", "FV215b (183)"], unique: 0
    },
    {
        id: 6, name: "\"Wet\" Ammo Rack", points: 1, type: "Equipment",
        effect: "You may equip an additional Ammo Upgrade card, Discard to cancel an Ammo Damaged Critical Card.",
        modifiers: [],
        abilities: [
            { id: "additional_upgrade_slot", slot: "ammo", value: 1 },
            { id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true }
        ],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter set", "M4A1 Sherman (76mm)"], unique: 0
    },
    {
        id: 7, name: "Armorer", points: 1, type: "Gunner",
        effect: "+1 Firepower while the crew is affected by a Crew Stunned or Optics damaged critical card.",
        modifiers: [{ stat: "firepower", value: 1, condition: ["crew_stunned", "optics_damaged"] }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Pz. Kpfw. IV Ausf. H", "Jagdtiger", "T-10"], unique: 0
    },
    {
        id: 8, name: "Automatic Fire Extinguisher", points: 2, type: "Consumable",
        effect: "Cancel an Engine Fire critical card.",
        modifiers: [],
        abilities: [{ id: "cancel_critical_card", critical: "engine_fire", uses: 1 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 9, name: "Battlefield Camouflage Scheme", points: 2, type: "Consumable",
        effect: "Discard to use. +1 Survivability during the Shooting Phase.",
        modifiers: [],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Paint set", unique: 0
    },
    {
        id: 10, name: "Binocular Telescope", points: 4, type: "Equipment",
        effect: "When stationary, this tank may modify a Hit into a Critical Hit when shooting at a tank that is not at Close Range.",
        modifiers: [],
        abilities: [{ id: "modify_hit_to_critical", condition: ["stationary", "target_not_at_close_range"], phase: "shooting" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Jagdtiger", "Rheinmetall Skorpion", "T57 Heavy Tank"], unique: 0
    },
    {
        id: 11, name: "Call for Vengeance", points: 1, type: "Radio Operator",
        effect: "When this tank is destroyed, all other tanks in this platoon gain +1 Initiative until the end of the next turn.",
        modifiers: [],
        abilities: [{ id: "platoon_initiative_bonus_on_destruction", stat: "initiative", value: 1, target: "other_friendly_tanks", duration: "end_of_next_turn" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Cromwell", "KV-1S", "M24 Chaffee", "Nashorn"], unique: 0
    },
    {
        id: 12, name: "Camouflage Net", points: 6, type: "Equipment",
        effect: "+1 Survivability while stationary",
        modifiers: [{ stat: "survivability", value: 1, condition: "stationary" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Nashorn", "Charioteer"], unique: 0
    },
    {
        id: 13, name: "Coated Optics", points: 3, type: "Equipment",
        effect: "+1 Initiative.",
        modifiers: [{ stat: "initiative", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["SU-100", "M26 Pershing", "E-100"], unique: 0
    },
    {
        id: 14, name: "Concealment", points: 6, type: "Crew - Any",
        effect: "+1 Survivability while in cover.",
        modifiers: [{ stat: "survivability", value: 1, condition: "in_cover" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Sherman VC Firefly", "Jagdpanzer 38(T) Hetzer", "SU-85", "Achilles", "Rheinmetall Skorpion"], unique: 0
    },
    {
        id: 15, name: "Custom Paint Job", points: 2, type: "Consumable",
        effect: "Discard to use. +2 Initiative",
        modifiers: [],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Paint set", unique: 0
    },
    {
        id: 16, name: "Cyclone Filter", points: 3, type: "Equipment",
        effect: "+1 Initiative during the Movement Phase. Re-roll a failed repair roll when repairing an Engine Fire critical card.",
        modifiers: [{ stat: "initiative", value: 1, phase: "movement" }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "M3 Lee", "Comet", "Jagdpanzer E-100", "T-10"], unique: 0
    },
    {
        id: 17, name: "Deadeye", points: 5, type: "Gunner",
        effect: "Draw two critical cards for the first critical hit scored by this tank each turn. The shooting player chooses one of these to apply and discards the other.",
        modifiers: [],
        abilities: [{ id: "draw_two_critical_cards_choose_one", condition: "first_critical_hit_each_turn" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "M3 Lee", "Pz.Kpfw III Ausf. J", "T-54", "E-100", "Tortoise", "M103"], unique: 0
    },
    {
        id: 18, name: "Designated Target", points: 5, type: "Gunner",
        effect: "When shooting, the defending tank does not gain the In Cover bonus if it has already shot in this phase or has a movement token.",
        modifiers: [],
        abilities: [{ id: "ignore_cover_bonus", phase: "shooting", target: "defending_tank", condition: ["target_has_shot_this_phase", "target_has_movement_token"] }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "T-34", "T26E4 Super Pershing"], unique: 0
    },
    {
        id: 19, name: "Eagle Eye", points: 5, type: "Commander",
        effect: "When shooting, this tank may roll 1 less attack die, then modify a Hit to a Critical Hit",
        modifiers: [],
        abilities: [{ id: "modify_hit_to_critical", phase: "shooting", cost: { stat: "attack_dice", value: -1 } }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "StuG III Ausf. G", "ISU-152", "M4A3E8 Sherman", "Sexton II", "E-100"], unique: 0
    },
    {
        id: 20, name: "Enhanced Gun Laying Drive", points: 2, type: "Equipment",
        effect: "While stationary or have a Movement 1 token, this tank gains +2 Initiative during the Shooting Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting", condition: ["stationary", "movement_token_1"] }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 21, name: "Enhanced Suspension", points: 2, type: "Equipment",
        effect: "+1 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "T-34", "Panther", "Jagdpanzer E-100"], unique: 0
    },
    {
        id: 22, name: "Factory Fresh Paint Job", points: 1, type: "Consumable",
        effect: "Discard to use. +1 Initiative",
        modifiers: [],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Paint set", unique: 0
    },
    {
        id: 23, name: "Fill Tanks with CO2", points: 1, type: "Equipment",
        effect: "Discard to use. Cancel a Lucky Hit critical card.",
        modifiers: [],
        abilities: [{ id: "cancel_critical_card", critical: "lucky_hit", uses: 1, requires_discard: true }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Valentine", "M26 Pershing", "T-54"], unique: 0
    },
    {
        id: 24, name: "Firefighting", points: 1, type: "Crew - Any",
        effect: "Re-roll a failed repair roll when repairing an Engine Fire critical card.",
        modifiers: [],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 25, name: "Gun Rammer", points: 2, type: "Equipment",
        effect: "+1 Initiative during the Shooting Phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Nashorn", "FV215b (183)"], unique: 0
    },
    {
        id: 26, name: "Improved Aiming", points: 4, type: "Equipment",
        effect: "Tank destroyers, artillery: +3 Initiative during the Shooting Phase. Others: +2 Initiative during the Shooting Phase.",
        modifiers: [
            { stat: "initiative", value: 3, phase: "shooting", condition: ["tank_destroyer", "artillery"] },
            { stat: "initiative", value: 2, phase: "shooting", condition: "not_tank_destroyer_or_artillery" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["SU-85", "Jagdtiger", "M18 Hellcat", "Achilles", "Rheinmetall Skorpion"], unique: 0
    },
    {
        id: 27, name: "Improved Engine", points: 2, type: "Engine",
        effect: "+1 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 28, name: "Improved Gun", points: 2, type: "Gun",
        effect: "+1 Initiative during the Shooting phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 29, name: "Improved Hardening", points: 4, type: "Equipment",
        effect: "+1 hit point (counts as red). Re-roll a failed repair roll when repairing a track destroyed critical card. Heavy tanks only: +1 Initiative during the Movement Phase.",
        modifiers: [
            { stat: "hit_points", value: [1, 0, 0, 0] },
            { stat: "initiative", value: 1, phase: "movement", condition: "heavy_tank" }
        ],
        abilities: [{ id: "reroll_failed_repair", critical: "track_destroyed" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Tiger II", "Churchill I", "IS-3", "M103", "Conqueror"], unique: 0
    },
    {
        id: 30, name: "Improved Radio", points: 4, type: "Radio",
        effect: "At the start of the Shooting Phase, this tank may swap its base Initiative with another friendly tank until the end of the phase.",
        modifiers: [],
        abilities: [{ id: "swap_base_initiative", trigger: "start_of_shooting_phase", target: "friendly_tank", duration: "end_of_phase" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Comet"], unique: 0
    },
    {
        id: 31, name: "Improved Suspension", points: 2, type: "Suspension",
        effect: "+1 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 32, name: "Improved Ventilation", points: 2, type: "Equipment",
        effect: "Re-roll a failed repair roll when repairing Radio Damaged or Bailed Out critical cards.",
        modifiers: [],
        abilities: [{ id: "reroll_failed_repair", critical: ["radio_damaged", "bailed_out"] }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 33, name: "Intuition", points: 5, type: "Loader",
        effect: "At the beginning of the Shooting Phase, discard an ammo upgrade card to gain +6 Initiative for the phase.",
        modifiers: [{ stat: "initiative", value: 6, phase: "shooting", condition: "discard_ammo_upgrade" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "SU-100", "Tortoise", "M48A5 Patton"], unique: 0
    },
    {
        id: 34, name: "Jack of All Trades", points: 4, type: "Crew - Any",
        effect: "At the start of each turn, choose one of the following: +2 Initiative during the Shooting Phase, +2 Initiative during the Movement Phase",
        modifiers: [],
        abilities: [{ id: "choose_modifier_each_turn", options: [
            { stat: "initiative", value: 2, phase: "shooting" },
            { stat: "initiative", value: 2, phase: "movement" }
        ] }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Pz. Kpfw. IV Ausf. H", "Comet", "Rheinmetall Skorpion", "T57 Heavy Tank"], unique: 0
    },
    {
        id: 35, name: "Large First Aid Kit", points: 2, type: "Consumable",
        effect: "Cancel a Crew Injured critical card.",
        modifiers: [],
        abilities: [{ id: "cancel_critical_card", critical: "crew_injured", uses: 1 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Loza's M4-A2 Sherman", "Leopard 1"], unique: 0
    },
    {
        id: 36, name: "Large Repair Kit", points: 2, type: "Consumable",
        effect: "Repair an Engine Damaged, Jammed Turret, Track Destroyed, or Optics Damaged critical card.",
        modifiers: [],
        abilities: [{ id: "repair_critical_card", critical: ["engine_damaged", "jammed_turret", "track_destroyed", "optics_damaged"], uses: 1 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "M4A1 Sherman", "T-54 First Prototype"], unique: 0
    },
    {
        id: 37, name: "Low Noise System", points: 4, type: "Equipment",
        effect: "When defending, before assembling a defence dice pool, roll a die. On a Critical Hit, this tank gains +1 Survivability. Light Tanks: On a Critical Hit or Hit, this tank gains +1 Survivability.",
        modifiers: [],
        abilities: [
            { id: "defensive_survivability_roll", trigger: "before_defence_dice", success: ["critical_hit"], modifier: { stat: "survivability", value: 1 }, condition: "not_light_tank" },
            { id: "defensive_survivability_roll", trigger: "before_defence_dice", success: ["critical_hit", "hit"], modifier: { stat: "survivability", value: 1 }, condition: "light_tank" }
        ],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Crusader", "M24 Chaffee", "T-70"], unique: 0
    },
    {
        id: 38, name: "Manual Fire Extinguisher", points: 1, type: "Consumable",
        effect: "Re-roll a failed repair roll when repairing an Engine Fire critical card.",
        modifiers: [],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 39, name: "Mentor", points: 4, type: "Commander",
        effect: "+2 Initiative during the Movement Phase for every 2 Crew Cards, including this crew card, attached to this tank.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement", per: 2, count: "crew_cards_including_this_card" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Tiger I", "T26E4 Super Pershing", "M48A5 Patton"], unique: 0
    },
    {
        id: 40, name: "Modified Configuration", points: 4, type: "Equipment",
        effect: "This tank may attempt to repair an additional critical card during the repair damage step. Discard to cancel an ammo damaged, engine damaged, or engine fire critical card. Heavy tanks only: Re-roll a failed repair card.",
        modifiers: [],
        abilities: [
            { id: "additional_critical_repair", value: 1 },
            { id: "cancel_critical_card", critical: ["ammo_damaged", "engine_damaged", "engine_fire"], uses: 1, requires_discard: true },
            { id: "reroll_failed_repair", condition: "heavy_tank" }
        ],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Tiger II", "T29", "IS-7", "Conqueror", "T57 Heavy Tank"], unique: 0
    },
    {
        id: 41, name: "Off-Road Driving", points: 3, type: "Driver",
        effect: "+2 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Tiger I", "Churchill VII", "IS-7", "Jagdpanzer E-100"], unique: 0
    },
    {
        id: 42, name: "Preventative Maintenance", points: 5, type: "Driver",
        effect: "When defending, this tank may modify a Hit to a Critical Hit",
        modifiers: [],
        abilities: [{ id: "modify_defensive_hit_to_critical", trigger: "defending" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "T-34", "Pz. Kpfw. III Ausf. J", "Comet", "T-62A", "M48A5 Patton"], unique: 0
    },
    {
        id: 43, name: "Recon", points: 3, type: "Commander",
        effect: "+1 Initiative during the Movement Phase. At the start of the game, immediately after deployment, this tank may make up to two moves.",
        modifiers: [{ stat: "initiative", value: 1, phase: "movement" }],
        abilities: [{ id: "additional_moves_after_deployment", value: 2, trigger: "after_deployment" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 44, name: "Relaying", points: 6, type: "Radio Operator",
        effect: "At the start of the Shooting Phase, choose another tank to gain this tank's base Initiative until the end of the phase.",
        modifiers: [],
        abilities: [{ id: "grant_base_initiative", trigger: "start_of_shooting_phase", target: "friendly_tank", source: "owner_base_initiative", duration: "end_of_phase" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "M4A1 Sherman", "Panther", "Loza's M4-A2 Sherman"], unique: 0
    },
    {
        id: 45, name: "Repair", points: 1, type: "Crew - Any",
        effect: "This tank may attempt to repair an additional critical card each turn.",
        modifiers: [],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 46, name: "RNG Strikes Again", points: 8, type: "Consumable",
        effect: "Re-roll any Advantage roll or attack, defence, or repair roll on any friendly tank.",
        modifiers: [],
        abilities: [{ id: "reroll_friendly_tank_roll", rolls: ["advantage", "attack", "defence", "repair"], target: "any_friendly_tank", uses: 1 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Gaming Dice & Tokens Set", unique: 0
    },
    {
        id: 47, name: "Safe Stowage", points: 2, type: "Loader",
        effect: "+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card.",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [{ id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 48, name: "Signal Boosting", points: 3, type: "Radio Operator",
        effect: "Tanks in this platoon that have a lower base Initiative than this tank gain +1 Initiative during the Shooting Phase.",
        modifiers: [],
        abilities: [{ id: "platoon_initiative_bonus", stat: "initiative", value: 1, phase: "shooting", target: "friendly_tanks", condition: "lower_base_initiative_than_owner" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "M10 Wolverine", "T-62A"], unique: 0
    },
    {
        id: 49, name: "Situational Awareness", points: 5, type: "Radio Operator",
        effect: "+2 Initiative",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "ISU-152", "IS-7", "Jagdpanzer E-100", "FV215b (183)"], unique: 0
    },
    {
        id: 50, name: "Sixth Sense", points: 6, type: "Commander",
        effect: "At the start of the Shooting Phase, roll a die. On a Hit or Critical Hit this tank may make a single move. This move does not increase its movement token.",
        modifiers: [],
        abilities: [{ id: "move_on_roll", trigger: "start_of_shooting_phase", success: ["hit", "critical_hit"], moves: 1, movement_token_change: 0 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Valentine", "IS-2", "M4A1 Sherman (76mm)", "T95"], unique: 0
    },
    {
        id: 51, name: "Small First Aid Kit", points: 1, type: "Consumable",
        effect: "Roll a dice, on a Hit or Critical Hit cancel a Crew Injured critical card.",
        modifiers: [],
        abilities: [{ id: "cancel_critical_card_on_roll", critical: "crew_injured", success: ["hit", "critical_hit"], uses: 1 }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 52, name: "Small Repair Kit", points: 1, type: "Consumable",
        effect: "Re-roll a failed Repair roll when repairing an Engine Damaged, Jammed Turret, Track Destroyed, or Optics Damaged critical card.",
        modifiers: [],
        abilities: [{ id: "reroll_failed_repair", critical: ["engine_damaged", "jammed_turret", "track_destroyed", "optics_damaged"] }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 53, name: "Smooth Ride", points: 8, type: "Driver",
        effect: "When shooting, treat this tank's movement as one less when calculating its target's defence dice.",
        modifiers: [],
        abilities: [{ id: "reduce_movement_for_target_defence", value: 1, phase: "shooting", target: "defending_tank" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "KV-1S", "M26 Pershing", "Challenger", "T26E4 Super Pershing", "Loza's M4-A2 Sherman", "Leopard 1"], unique: 0
    },
    {
        id: 54, name: "Sound Detection", points: 3, type: "Commander",
        effect: "+1 Survivability when Defending against an SPG",
        modifiers: [{ stat: "survivability", value: 1, condition: "defending_against_spg" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Archer", "Leopard 1"], unique: 0
    },
    {
        id: 55, name: "Spall Liner", points: 5, type: "Equipment",
        effect: "When defending, this tank may modify a Hit to a Critical Hit",
        modifiers: [],
        abilities: [{ id: "modify_defensive_hit_to_critical", trigger: "defending" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "IS-2", "FV215b (183)"], unique: 0
    },
    {
        id: 56, name: "Toolbox", points: 1, type: "Equipment",
        effect: "When stationary this tank may attempt to repair an additional critical card during the repair damage step.",
        modifiers: [],
        abilities: [{ id: "additional_critical_repair", value: 1, condition: "stationary" }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "T-10"], unique: 0
    },
    {
        id: 57, name: "Turbocharger", points: 4, type: "Equipment",
        effect: "Medium tanks: +3 Initiative during the Movement Phase. All others: +2 Initiative during the Movement Phase.",
        modifiers: [
            { stat: "initiative", value: 3, phase: "movement", condition: "medium_tank" },
            { stat: "initiative", value: 2, phase: "movement", condition: "not_medium_tank" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["T-34-85", "M4A3E8 Sherman", "T-54", "M4A3E2 Sherman Jumbo", "Centurion Mk. I", "Leopard 1"], unique: 0
    },
    {
        id: 58, name: "Vertical Stabilizer", points: 4, type: "Equipment",
        effect: "When stationary or while you have a Movement 1 token, you may re-roll one attack die.",
        modifiers: [],
        abilities: [{ id: "reroll_attack_die", value: 1, condition: ["stationary", "movement_token_1"] }],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: ["Starter sets", "Cromwell", "M4A1 Sherman (76mm)", "Panther", "Maus", "IS-7", "T-54 First Prototype"], unique: 0
    },
    {
        id: 59, name: "Edwin Crane", points: 9, type: "Commander",
        effect: "Mentor (+2 Initiative in the Movement Phase for every two crew cards attached to this tank), Eagle Eye (when shooting, this tank may roll 1 less attack die, then modify a Hit to a Critical Hit)",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement", per: 2, count: "crew_cards_including_this_card" }],
        abilities: [{ id: "modify_hit_to_critical", phase: "shooting", cost: { stat: "attack_dice", value: -1 } }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: ["Starter sets", "M26 Pershing", "SU-76M/SU-122A"], unique: 1
    },
    {
        id: 60, name: "Nathaniel Campbell", points: 6, type: "Commander",
        effect: "Brothers in Arms - Commander (+2 initiative during the Movement phase for every two Brothers in Arms Crew Cards attached to this tank), Eagle Eye (when Shooting, this tank my roll -1 die, then modify a hit to a critical hit), Sixth Sense (At the start of the Shooting Phase, roll a die. On a Hit or Critical Hit this tank may make a single move. This move does not increase its movement token)",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement", per: 2, count: "brothers_in_arms_crew_cards" }],
        abilities: [
            { id: "modify_hit_to_critical", phase: "shooting", cost: { stat: "attack_dice", value: -1 } },
            { id: "move_on_roll", trigger: "start_of_shooting_phase", success: ["hit", "critical_hit"], moves: 1, movement_token_change: 0 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M3 Lee", unique: 1
    },
    {
        id: 61, name: "Norma Burton", points: 9, type: "Commander",
        effect: "Concealment (+1 Survivability while In Cover), Sound Detection (+1 Survivability when Defending against an SPG)",
        modifiers: [
            { stat: "survivability", value: 1, condition: "in_cover" },
            { stat: "survivability", value: 1, condition: "defending_against_spg" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "T29", unique: 1
    },
    {
        id: 62, name: "Dorothy Palmer", points: 6, type: "Driver",
        effect: "Preventative Maintenance (When Defending, this Tank may Modify a hit to a crit), Repair (This tank may attempt to Repair an additional Critical Card each turn.)",
        modifiers: [],
        abilities: [
            { id: "modify_defensive_hit_to_critical", trigger: "defending" },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "T95", unique: 1
    },
    {
        id: 63, name: "Hamlin Ashing", points: 12, type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the movemenet phase), Smooth Ride (while shooting, treat this tank's movement token as one less when calculating its target's defence dice)",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "reduce_movement_for_target_defence", value: 1, phase: "shooting", target: "defending_tank" }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M24 Chaffee", unique: 1
    },
    {
        id: 64, name: "Michael Hanneman", points: 8, type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the Movement Phase), Preventative Maintenance (When defending, this tank may modify a Hit to a Critical Hit)",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "modify_defensive_hit_to_critical", trigger: "defending" }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M4A1 Sherman", unique: 1
    },
    {
        id: 65, name: "Connor Rycroft", points: 11, type: "Gunner",
        effect: "Designated Target (When shooting, the defending tank does not gain the In Cover bonus if it has already shot in this phase or has a movemenet token), Deadeye (Draw two critical cards for the first critical hit scored by this tank each turn. The shooting player choses one of these to apply and discards the other).",
        modifiers: [],
        abilities: [
            { id: "ignore_cover_bonus", phase: "shooting", target: "defending_tank", condition: ["target_has_shot_this_phase", "target_has_movement_token"] },
            { id: "draw_two_critical_cards_choose_one", condition: "first_critical_hit_each_turn" }
        ],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M10 Wolverine", unique: 1
    },
    {
        id: 66, name: "Roberta Jackson", points: 4, type: "Gunner",
        effect: "Snap Shot (Tank without Assault Gun, +2 initiative during the Shooting Phase), Repair (This Tank may attempt to Repair an additional Critical Card each turn.)",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" }],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M48A5 Patton", unique: 1
    },
    {
        id: 67, name: "Tony Meacham", points: 8, type: "Gunner",
        effect: "Snap Shot (+2 Initiative during the Shooting Phase), Concealment (+1 Survivability while in Cover)",
        modifiers: [
            { stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M4A3E2 Sherman \"Jumbo\"", unique: 1
    },
    {
        id: 68, name: "Bonnie Milford", points: 7, type: "Loader",
        effect: "Adrenaline Rush (+1 firepower while in-the-red), Concealment (+1 survivability while In Cover)",
        modifiers: [
            { stat: "firepower", value: 1, condition: "in_the_red" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M103", unique: 1
    },
    {
        id: 69, name: "Logan MacCathy", points: 8, type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase, Discard to cancel an Ammo Damaged Critical Card.), Intuition (At the beginning of the Shooting Phase, discard an Ammo upgrade card to gain +6 Initiative for the Phase.)",
        modifiers: [
            { stat: "initiative", value: 1, phase: "shooting" },
            { stat: "initiative", value: 6, phase: "shooting", condition: "discard_ammo_upgrade" }
        ],
        abilities: [{ id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M4A1 Sherman (76mm)", unique: 1
    },
    {
        id: 70, name: "Luke Gomez", points: 2, type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [
            { id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "T57 Heavy Tank", unique: 1
    },
    {
        id: 71, name: "Quinn Kennell", points: 2, type: "Gunner",
        effect: "Armorer (+1 Firepower while this Tank is affected by a Crew Stunned or Optics Damaged Critical Card), Repair (This Tank may attempt to Repair an additional Critical Card each turn.)",
        modifiers: [{ stat: "firepower", value: 1, condition: ["crew_stunned", "optics_damaged"] }],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M4A3E8 Sherman", unique: 1
    },
    {
        id: 72, name: "Seth Douglas", points: 2, type: "Loader",
        effect: "Adrenaline Rush (+1 Firepower while in-the-red), Firefighting (Re-roll a failed Repair roll when Repairing an Engine Fire Critical Card)",
        modifiers: [{ stat: "firepower", value: 1, condition: "in_the_red" }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "T26E4 Super Pershing", unique: 1
    },
    {
        id: 73, name: "Andrew Hetfield", points: 5, type: "Radio Operator",
        effect: "Situational Awareness (+2 Initiative), Firefighting (Re-roll a failed repair roll when repairing an Engine Fire critical card)",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M7 Priest", unique: 1
    },
    {
        id: 74, name: "Miles O'Connell", points: 6, type: "Radio Operator",
        effect: "Situational Awareness (+2 Initiative), Call for Vengeance (When this tank is destroyed, all other tanks in this platoon gain +1 Initiative until the end of the next turn)",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [{ id: "platoon_initiative_bonus_on_destruction", stat: "initiative", value: 1, target: "other_friendly_tanks", duration: "end_of_next_turn" }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: "M26 Pershing", unique: 1
    },
    {
        id: 75, name: "Case of Cola", points: 1, type: "Consumable",
        effect: "Repair a Radio Damaged or Bailed Out critical card.",
        modifiers: [],
        abilities: [{ id: "repair_critical_card", critical: ["radio_damaged", "bailed_out"], uses: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "American" }] },
        removeAbilities: [], availability: ["Starter sets", "M4A1 Sherman", "M10 Wolverine"], unique: 0
    },
    {
        id: 76, name: "Pudding and Tea", points: 1, type: "Consumable",
        effect: "Repair a Radio Damaged or Bailed Out critical card.",
        modifiers: [],
        abilities: [{ id: "repair_critical_card", critical: ["radio_damaged", "bailed_out"], uses: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: ["Starter sets", "Churchill VII"], unique: 0
    },
    {
        id: 77, name: "Chocolate", points: 1, type: "Consumable",
        effect: "Repair a Radio Damaged or Bailed Out critical card.",
        modifiers: [],
        abilities: [{ id: "repair_critical_card", critical: ["radio_damaged", "bailed_out"], uses: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [], availability: ["Starter sets", "Pz.Kpfw IV Ausf. H", "Tiger I", "E-100"], unique: 0
    },
    {
        id: 78, name: "100-Octane Gasoline", points: 1, type: "Consumable",
        effect: "+2 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { anyOf: [{ type: "nation", value: "American" }, { type: "nation", value: "British" }, { type: "nation", value: "German" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 79, name: "105-Octane Gasoline", points: 2, type: "Consumable",
        effect: "+3 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 3, phase: "movement" }],
        abilities: [],
        restrictions: { anyOf: [{ type: "nation", value: "American" }, { type: "nation", value: "British" }, { type: "nation", value: "German" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 80, name: "Extra Combat Rations", points: 1, type: "Consumable",
        effect: "Repair a Radio Damaged or Bailed Out critical card.",
        modifiers: [],
        abilities: [{ id: "repair_critical_card", critical: ["radio_damaged", "bailed_out"], uses: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [], availability: ["Starter sets", "KV-1S", "IS-2", "T-54 First Prototype"], unique: 0
    },
    {
        id: 81, name: "Lend-Lease Oil", points: 1, type: "Consumable",
        effect: "+2 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [], availability: ["Starter sets", "SU-100", "ISU-152", "T-62A"], unique: 0
    },
    {
        id: 82, name: "Removed Speed Governor", points: 1, type: "Equipment",
        effect: "At the start of the Movement Phase, this tank may suffer 1 damage to gain +3 Initiative until the end of this phase.",
        modifiers: [{ stat: "initiative", value: 3, phase: "movement", condition: "suffer_1_damage", trigger: "start_of_movement_phase", duration: "end_of_phase" }],
        abilities: [{ id: "self_inflict_damage", value: 1, trigger: "start_of_movement_phase", optional: true }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 83, name: "Improved Turret", points: 2, type: "Turret",
        effect: "+1 Initiative during the Shooting Phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [],
        restrictions: {
            allOf: [
                { type: "vehicle", value: "any" },
                { type: "ability", operator: "absent", value: "Assault Gun" }
            ]
        },
        removeAbilities: [], availability: "Starter sets", unique: 0
    },
    {
        id: 84, name: "GM 6062 6-71M", points: 2, type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Archer" }] },
        removeAbilities: [], availability: "Archer", unique: 0
    },
    {
        id: 85, name: "OQF 17-PDR AT Gun Mk. VII", points: 3, type: "Gun",
        effect: "+1 Firepower",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Archer" }] },
        removeAbilities: [], availability: "Archer", unique: 0
    },
    {
        id: 86, name: "Requesting Fire", points: 7, type: "Radio",
        effect: "+1 Initiative during the Shooting Phase. When shooting this tank may draw Line of Sight to a target from another friendly Tank.",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [{ id: "use_friendly_tank_line_of_sight", phase: "shooting", source: "friendly_tank" }],
        restrictions: { allOf: [{ type: "tankType", value: "artillery" }] },
        removeAbilities: [], availability: ["Sexton II", "M7 Priest", "Hummel"], unique: 0
    },
    {
        id: 87, name: "Cayden Tole", points: 6, type: "Commander",
        effect: "Repair (This Tank may attempt to Repair an additional Critical Card each turn.), Sixth Sense (At the start of the Shooting Phase roll a die, on a hit or crit this Tank may make a single move. This does not increase its Movement token.)",
        modifiers: [],
        abilities: [
            { id: "additional_critical_repair", value: 1 },
            { id: "move_on_roll", trigger: "start_of_shooting_phase", success: ["hit", "critical_hit"], moves: 1, movement_token_change: 0 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Challenger", unique: 1
    },
    {
        id: 88, name: "Frances Green", points: 9, type: "Commander",
        effect: "Concealment (+1 Survivability while in Cover.), Sound Detection (+1 Survivability when Defending against an SPG)",
        modifiers: [
            { stat: "survivability", value: 1, condition: "in_cover" },
            { stat: "survivability", value: 1, condition: "defending_against_spg" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Tortoise", unique: 1
    },
    {
        id: 89, name: "Peter Kingston", points: 9, type: "Commander",
        effect: "Mentor (+2 Initiative in the Movement Phase for every two crew cards attached to this tank), Eagle Eye (when shooting, this tank may roll 1 less attack die, then modify a Hit to a Critical Hit)",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement", per: 2, count: "crew_cards_including_this_card" }],
        abilities: [{ id: "modify_hit_to_critical", phase: "shooting", cost: { stat: "attack_dice", value: -1 } }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Churchill VII", unique: 1
    },
    {
        id: 90, name: "Alice Moore", points: 6, type: "Driver",
        effect: "Preventative Maintenance (When Defending, this Tank may Modify a hit to a crit), Repair (This tank may attempt to Repair an additional Critical Card each turn.)",
        modifiers: [],
        abilities: [
            { id: "modify_defensive_hit_to_critical", trigger: "defending" },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Charioteer", unique: 1
    },
    {
        id: 91, name: "Farley Cornell", points: 12, type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the Movement Phase), Smooth Ride (When shooting, treat this tank's movement as one less when calculating its target's defence dice)",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "reduce_movement_for_target_defence", value: 1, phase: "shooting", target: "defending_tank" }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Crusader", unique: 1
    },
    {
        id: 92, name: "Hubert McDowall", points: 6, type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the Movement Phase), Preventative Maintenance (When defending, this tank may modify a Hit to a Critical Hit).",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "modify_defensive_hit_to_critical", trigger: "defending" }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "", unique: 1
    },
    {
        id: 93, name: "Adrian Daughtry", points: 8, type: "Gunner",
        effect: "Snap Shot (Tank Without Assault Gun: +2 Initiative during the Shooting Phase), Concealment (+1 Survivability while In Cover.)",
        modifiers: [
            { stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "FV215b (183)", unique: 1
    },
    {
        id: 94, name: "Reuben Manyweather", points: 2, type: "Gunner",
        effect: "Armorer (+1 Firepower while this Tank is affected by a Crew Stunned or Optics Damaged Critical Card), Repair (This Tank may attempt to Repair an additional Critical Card each turn.)",
        modifiers: [{ stat: "firepower", value: 1, condition: ["crew_stunned", "optics_damaged"] }],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Comet", unique: 1
    },
    {
        id: 95, name: "Wayne Turvey", points: 11, type: "Gunner",
        effect: "Designated Target (When shooting, the defending tank does not gain the In Cover bonus if it has already shot in this phase or has a movemenet token), Deadeye (Draw two critical cards for the first critical hit scored by this tank each turn. The shooting player choses one of these to apply and discards the other).",
        modifiers: [],
        abilities: [
            { id: "ignore_cover_bonus", phase: "shooting", target: "defending_tank", condition: ["target_has_shot_this_phase", "target_has_movement_token"] },
            { id: "draw_two_critical_cards_choose_one", condition: "first_critical_hit_each_turn" }
        ],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Cromwell", unique: 1
    },
    {
        id: 96, name: "Grace Johnson", points: 4, type: "Gunner",
        effect: "Snap Shot (+2 Initiative during the Shooting Phase), Repair (This Tank may attempt to Repair an additional Critical Card each turn.)",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" }],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Centurion Mk. I", unique: 1
    },
    {
        id: 97, name: "Bridget Wood", points: 7, type: "Loader",
        effect: "Adrenaline Rush (+1 firepower while In-the-red), Concealment (+1 Survivability while In Cover)",
        modifiers: [
            { stat: "firepower", value: 1, condition: "in_the_red" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Conqueror", unique: 1
    },
    {
        id: 98, name: "Craig Maddocks", points: 2, type: "Loader",
        effect: "Adrenaline Rush (+1 Firepower while in-the-red), Firefighting (Re-roll a failed Repair roll when Repairing an Engine Fire Critical Card)",
        modifiers: [{ stat: "firepower", value: 1, condition: "in_the_red" }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Churchill I", unique: 1
    },
    {
        id: 99, name: "Malcolm Pride", points: 8, type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card), Intuition (At the beginning of the Shooting Phase, discard an ammo upgrade card to gain +6 Initiative for the phase).",
        modifiers: [
            { stat: "initiative", value: 1, phase: "shooting" },
            { stat: "initiative", value: 6, phase: "shooting", condition: "discard_ammo_upgrade" }
        ],
        abilities: [{ id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [], availability: "Sexton II", unique: 1
    },
    {
        id: 100, name: "Snap Shot", points: 3, type: "Gunner",
        effect: "Snap Shot (+2 Initiative during the Shooting Phase)",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "", unique: 0
    },
    {
        id: 101, name: "Adrenaline Rush", points: 1, type: "Loader",
        effect: "Adrenaline Rush (+1 firepower while in-the-red)",
        modifiers: [{ stat: "firepower", value: 1, condition: "in_the_red" }],
        abilities: [],
        restrictions: { allOf: [{ type: "vehicle", value: "any" }] },
        removeAbilities: [], availability: "", unique: 0
    },
    {
        id: 102, name: "Burst HE Shell", points: 3, type: "Ammo",
        effect: "Discard to use. Discard an uncancelled Critical Hit to apply a Stunned Critical token to the target Tank and each Tank within Close Range and Line of Sight of the target tank.",
        modifiers: [],
        abilities: [],
        restrictions: { allOf: [{ type: "tankType", value: "artillery" }] },
        removeAbilities: [], availability: "", unique: 0
    },
    {
        id: 103, name: "Heavy HEAT Shell", points: 2, type: "Ammo",
        effect: "Discard to use. -1 Firepower. Lose High Explosive. Gains Big Gun.",
        modifiers: [],
        abilities: [],
        restrictions: {
            allOf: [
                { type: "ability", value: "High Explosive" },
                { type: "stat", stat: "firepower", operator: ">=", value: 7 }
            ]
        },
        removeAbilities: [], availability: "", unique: 0
    },
    {
        id: 104, name: "Light HEAT Shell", points: 2, type: "Ammo",
        effect: "Discard to use. -1 Firepower. Lose High Explosive.",
        modifiers: [],
        abilities: [],
        restrictions: {
            allOf: [
                { type: "ability", value: "High Explosive" },
                { type: "stat", stat: "firepower", operator: "<=", value: 6 }
            ]
        },
        removeAbilities: [], availability: "", unique: 0
    },
    {
        id: 105, name: "Heavy (APCR) Shell", points: 2, type: "Ammo",
        effect: "Discard to use. Add +1 Firepower when attacking a Tank at Close Range.",
        modifiers: [],
        abilities: [],
        restrictions: {
            allOf: [
                { type: "stat", stat: "firepower", operator: ">=", value: 5 }
            ]
        },
        removeAbilities: [], availability: "", unique: 0
    },
    {
        id: 106, name: "155mm AT Gun T7", points: 1, type: "Gun",
        effect: "-1 Initiative. Big Gun.",
        modifiers: [{ stat: "initiative", value: -1 }],
        abilities: ["Big Gun"],
        restrictions: { allOf: [{ type: "tank", value: "T95" }] },
        removeAbilities: [], availability: "", unique: 0
    },
     {
        id: 107,
        name: "105mm AT Gun T5E1",
        points: -8,
        type: "Gun",
        effect: "+1 Initiative. -1 Firepower.",
        modifiers: [{ stat: "initiative", value: 1 }, { stat: "firepower", value: -1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "T95" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 108,
        name: "Ford GAFM2A1",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "T95" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 109,
        name: "76mm AT Gun M1A2",
        points: 7,
        type: "Gun",
        effect: "+1 Firepower. +1 Initiative.",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M10 Wolverine" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 110,
        name: "M10T72M1",
        points: 3,
        type: "Turret",
        effect: "+2 Initiative during the Shooting Phase.",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M10 Wolverine" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 111,
        name: "WS No. 19 Mk. III",
        points: 2,
        type: "Radio",
        effect: "+1 Initiative",
        modifiers: [{ stat: "initiative", value: 1 }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Cromwell" },
                { type: "tank", value: "Crusader" },
                { type: "tank", value: "Churchill VII" },
                { type: "tank", value: "Sexton II" },
                { type: "tank", value: "Valentine" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 112,
        name: "Centurion Mk. III",
        points: 16,
        type: "Turret",
        effect: "+1 Survivability. +1 Green HP. Light Flank.",
        modifiers: [{ stat: "survivability", value: 1 }, { stat: "hitPoints", value: [0, 0, 0, 1] }],
        abilities: ["Light Flank"],
        restrictions: { allOf: [{ type: "tank", value: "Centurion Mk. I" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 113,
        name: "OQF 20-PDR Gun Type A Barrel",
        points: 11,
        type: "Gun",
        effect: "+1 Firepower. -1 Initiative.",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: -1 }],
        abilities: [],
        restrictions: {
            allOf: [
                { type: "tank", value: "Centurion Mk. I" },
                { type: "upgrade", value: "Centurion Mk. III", category: "Turret" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 114,
        name: "105mm AT Gun L7",
        points: 6,
        type: "Gun",
        effect: "+1 Firepower",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Charioteer" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 115,
        name: "Rolls-Royce Meteor Mk. IVB",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Charioteer" },
                { type: "tank", value: "Cromwell" },
                { type: "tank", value: "Comet" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 116,
        name: "T140",
        points: 7,
        type: "Turret",
        effect: "+1 Hit Point",
        modifiers: [{ stat: "hitPoints", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M103" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 117,
        name: "90mm Gun M3",
        points: 7,
        type: "Gun",
        effect: "+1 Firepower. -1 Initiative.",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: -1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "T29" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 118,
        name: "75mm Vickers HV",
        points: 11,
        type: "Gun",
        effect: "+1 Firepower. -2 Initiative. Loses High Explosive.",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: -2 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Churchill I" }] },
        removeAbilities: ["High Explosive"],
        availability: "",
        unique: 0
    },
    {
        id: 119,
        name: "QF 2-PDR Mk. X",
        points: 10,
        type: "Gun",
        effect: "+3 Initiative. Loses High Explosive. When attacking, you must Modify a Hit to a Critical Hit.",
        modifiers: [{ stat: "initiative", value: 3 }],
        abilities: ["Arrow Shot"],
        restrictions: { allOf: [{ type: "tank", value: "Churchill I" }] },
        removeAbilities: ["High Explosive"],
        availability: "",
        unique: 0
    },
    {
        id: 120,
        name: "Churchill III",
        points: 8,
        type: "Turret",
        effect: "+1 Initiative",
        modifiers: [{ stat: "initiative", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Churchill I" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 121,
        name: "Churchill IV",
        points: 4,
        type: "Turret",
        effect: "-1 Initiative. Fortress: When this tank is the target of a Side Shot, do not subtract a Defence die.",
        modifiers: [{ stat: "initiative", value: -1 }],
        abilities: ["Fortress"],
        restrictions: { allOf: [{ type: "tank", value: "Churchill VII" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 122,
        name: "QF 77mm Gun Mk. II",
        points: 4,
        type: "Gun",
        effect: "+1 Firepower. -2 Initiative.",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: -2 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Churchill VII" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 123,
        name: "3.7-Inch Howitzer",
        points: 7,
        type: "Gun",
        effect: "-1 Firepower. Big Gun.",
        modifiers: [{ stat: "firepower", value: -1 }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Cromwell" },
                { type: "tank", value: "Churchill VIII" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 124,
        name: "Rolls-Royce Meteor Mk. IVc",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Centurion Mk. I" },
                { type: "tank", value: "Conqueror" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 125,
        name: "Conqueror Mk. II ABP",
        points: 5,
        type: "Turret",
        effect: "+1 Hit Point",
        modifiers: [{ stat: "hitPoints", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Conqueror" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 126,
        name: "122mm M-30S",
        points: 3,
        type: "Gun",
        effect: "+1 Firepower. High Explosive: Discard all Critical Hits before Assessing Damage.",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: ["High Explosive"],
        restrictions: { allOf: [{ type: "tank", value: "SU-85" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 127,
        name: "V-2-34",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase. Reroll failed repairs for Engine Fire.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "SU-85" },
                { type: "tank", value: "T-34" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 128,
        name: "57mm ZIS-4",
        points: 1,
        type: "Gun",
        effect: "+1 Initiative. Arrow Shot: When attacking, you must Modify a Hit to a Critical Hit.",
        modifiers: [{ stat: "initiative", value: 1 }],
        abilities: ["Arrow Shot"],
        restrictions: { allOf: [{ type: "tank", value: "T-34" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 129,
        name: "57mm ZIS-2",
        points: 0,
        type: "Gun",
        effect: "+2 Initiative. Arrow Shot: When attacking, you must Modify a Hit to a Critical Hit.",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: ["Arrow Shot"],
        restrictions: { allOf: [{ type: "tank", value: "SU-76M" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 130,
        name: "M-80",
        points: 1,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "SU-76M" },
                { type: "tank", value: "SU-122A" },
                { type: "tank", value: "T-70" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 131,
        name: "45mm VT-42",
        points: 3,
        type: "Gun",
        effect: "+1 Firepower. Arrow Shot.",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: ["Arrow Shot"],
        restrictions: { allOf: [{ type: "tank", value: "T-70" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 132,
        name: "V-14",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "T-54" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 133,
        name: "V-2-34M",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "SU-100" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 134,
        name: "V-2-1S",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "KV-1S" },
                { type: "tank", value: "ISU-152" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 135,
        name: "10.5cm Pak L/52",
        points: 7,
        type: "Gun",
        effect: "+2 Initiative",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Jagdpanther" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 136,
        name: "7.5cm Pak 42 L/70",
        points: -1,
        type: "Gun",
        effect: "+2 Initiative. -1 Firepower.",
        modifiers: [{ stat: "initiative", value: 2 }, { stat: "firepower", value: -1 }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Jagdpanther" },
                { type: "tank", value: "Nashorn" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 137,
        name: "7.5cm KwK L/100",
        points: 3,
        type: "Gun",
        effect: "+1 Firepower. Arrow Shot.",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: ["Arrow Shot"],
        restrictions: { allOf: [{ type: "tank", value: "Panther" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 138,
        name: "Tiger II Serienturm",
        points: 6,
        type: "Turret",
        effect: "+1 Initiative. Light Flank: When this tank is the target of a Side Shot, subtract an additional Defence die.",
        modifiers: [{ stat: "initiative", value: 1 }],
        abilities: ["Light Flank"],
        restrictions: { allOf: [{ type: "tank", value: "Tiger II" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 139,
        name: "QOF 32-PDR AT Gun Mk. II",
        points: 5,
        type: "Gun",
        effect: "+1 Firepower",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: [],
        restrictions: {
            allOf: [
                { type: "tank", value: "Challenger" },
                { type: "upgrade", value: "Avenger", category: "Turret" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 140,
        name: "Avenger",
        points: -8,
        type: "Turret",
        effect: "-1 Initiative. Loses Light Flank.",
        modifiers: [{ stat: "initiative", value: -1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Challenger" }] },
        removeAbilities: ["Light Flank"],
        availability: "",
        unique: 0
    },
    {
        id: 141,
        name: "120mm Gun L1A1",
        points: 19,
        type: "Gun",
        effect: "+1 Firepower",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Conqueror" },
                { type: "tank", value: "Tortoise" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 142,
        name: "75mm Gun M3",
        points: -14,
        type: "Gun",
        effect: "-2 Firepower",
        modifiers: [{ stat: "firepower", value: -2 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Sherman VC Firefly" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 143,
        name: "GMC 6004 6-71A",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Valentine" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 144,
        name: "QOF 3-Inch Howitzer Mk. I",
        points: -4,
        type: "Gun",
        effect: "Loses Arrow Shot. High Explosive.",
        modifiers: [],
        abilities: ["High Explosive"],
        restrictions: { allOf: [{ type: "tank", value: "Crusader" }] },
        removeAbilities: ["Arrow Shot"],
        availability: "",
        unique: 0
    },
    {
        id: 145,
        name: "76mm Gun M1A1",
        points: 6,
        type: "Gun",
        effect: "+1 Firepower. -1 Initiative.",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: -1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M4A3E2 Sherman Jumbo" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 146,
        name: "Wright Continental R-975C4",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "M4A1 Sherman" },
                { type: "tank", value: "M4A1 Sherman (76mm)" },
                { type: "tank", value: "M18 Hellcat" },
                { type: "tank", value: "M7 Priest" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 147,
        name: "105mm Gun M4",
        points: 1,
        type: "Gun",
        effect: "+2 Firepower. -1 Initiative. High Explosive.",
        modifiers: [{ stat: "firepower", value: 2 }, { stat: "initiative", value: -1 }],
        abilities: ["High Explosive"],
        restrictions: {
            anyOf: [
                { type: "tank", value: "M4A1 Sherman" },
                { type: "tank", value: "M4A3E2 Sherman Jumbo" },
                { type: "tank", value: "M4A3E8 Sherman" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 148,
        name: "105mm Gun T5E1/45",
        points: -10,
        type: "Gun",
        effect: "+1 Initiative. -1 Firepower.",
        modifiers: [{ stat: "initiative", value: 1 }, { stat: "firepower", value: -1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M103" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 149,
        name: "10.5cm KwK L/28",
        points: 3,
        type: "Gun",
        effect: "+2 Initiative. High Explosive.",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: ["High Explosive"],
        restrictions: { allOf: [{ type: "tank", value: "Pz.Kpfw IV Ausf. H" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 150,
        name: "Maybach HL 230 TRM P45",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Tiger I" },
                { type: "tank", value: "Tiger II" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 151,
        name: "Maybach HL 210 TRM P30",
        points: 1,
        type: "Engine",
        effect: "+1 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 1, phase: "movement" }],
        abilities: [],
        restrictions: {
            anyOf: [
                { type: "tank", value: "Panther" },
                { type: "tank", value: "Jagdpanther" },
                { type: "tank", value: "Jagdtiger" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 152,
        name: "10.5cm StuH. 42 L/28",
        points: 2,
        type: "Gun",
        effect: "+2 Firepower. High Explosive.",
        modifiers: [{ stat: "firepower", value: 2 }],
        abilities: ["High Explosive"],
        restrictions: {
            anyOf: [
                { type: "tank", value: "StuG III Ausf. G" },
                { type: "tank", value: "Jagdpanzer 38(t) Hetzer" }
            ]
        },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 153,
        name: "Tatra Typ 103",
        points: 3,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase. Reroll failed repairs for Engine Fire.",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Jagdpanzer 38(t) Hetzer" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 154,
        name: "3.7cm KwK 36 L/46.5",
        points: 2,
        type: "Gun",
        effect: "+2 Initiative",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Pz.Kpfw III Ausf. J" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 155,
        name: "5cm KwK 39 L/60",
        points: 4,
        type: "Gun",
        effect: "+1 Firepower",
        modifiers: [{ stat: "firepower", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Pz.Kpfw III Ausf. J" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 156,
        name: "Maybach HL 120 TRM R",
        points: 1,
        type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "Hummel" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 157,
        name: "Marcus Quinn",
        points: 6,
        type: "Radio Operator",
        effect: "Situational Awareness (+2 Initiative), Call for Vengeance (When this tank is destroyed, all other tanks in this platoon gain +1 Initiative until the end of the next turn).",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [{ id: "platoon_initiative_bonus_on_destruction", stat: "initiative", value: 1, target: "other_friendly_tanks", duration: "end_of_next_turn" }],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 158,
        name: "Aaron Meyrick",
        points: 9,
        type: "Radio Operator",
        effect: "Situational Awareness (+2 Initiative), Signal Boosting (Tanks in this platoon that have a lower base Initiative than this tank gain +1 Initiative during the Shooting Phase), Relaying (At the start of the Shooting Phase, choose another tank to gain this tank's base Initiative until the end of the phase).",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [
            { id: "platoon_initiative_bonus", stat: "initiative", value: 1, phase: "shooting", target: "friendly_tanks", condition: "lower_base_initiative_than_owner" },
            { id: "grant_base_initiative", trigger: "start_of_shooting_phase", target: "friendly_tank", source: "owner_base_initiative", duration: "end_of_phase" }
        ],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 159,
        name: "Philip Young",
        points: 2,
        type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [
            { id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "British" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 160,
        name: "Yaroslav Abdulov",
        points: 8,
        type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the Movement Phase), Preventative Maintenance (When defending, this tank may modify a Hit to a Critical Hit).",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "modify_defensive_hit_to_critical", trigger: "defending" }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 161,
        name: "Ekaterina Petlyuk",
        points: 9,
        type: "Driver",
        effect: "Preventative Maintenance (When defending, this tank may modify a Hit to a Critical Hit), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [],
        abilities: [
            { id: "modify_defensive_hit_to_critical", trigger: "defending" },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 162,
        name: "Timur Troshin",
        points: 8,
        type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card), Intuition (At the beginning of the Shooting Phase, discard an Ammo upgrade card to gain +6 Initiative for the phase).",
        modifiers: [
            { stat: "initiative", value: 1, phase: "shooting" },
            { stat: "initiative", value: 6, phase: "shooting", condition: "discard_ammo_upgrade" }
        ],
        abilities: [{ id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 163,
        name: "Mikhail Travkin",
        points: 2,
        type: "Loader",
        effect: "Adrenaline Rush (+1 Firepower while in-the-red), Firefighting (Re-roll a failed repair roll when repairing an Engine Fire critical card).",
        modifiers: [{ stat: "firepower", value: 1, condition: "in_the_red" }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 164,
        name: "Alexandra Kostrikova",
        points: 7,
        type: "Loader",
        effect: "Adrenaline Rush (+1 Firepower while in-the-red), Concealment (+1 Survivability while in Cover).",
        modifiers: [
            { stat: "firepower", value: 1, condition: "in_the_red" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 165,
        name: "Sergey Merinov",
        points: 5,
        type: "Radio Operator",
        effect: "Situational Awareness (+2 Initiative), Firefighting (Re-roll a failed repair roll when repairing an Engine Fire critical card).",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 166,
        name: "Abel Smythe",
        points: 9,
        type: "Commander",
        effect: "Concealment (+1 Survivability while in Cover), Recon (+1 Initiative during the Movement Phase. At the start of the game, immediately after deployment, this tank may make up to two moves).",
        modifiers: [
            { stat: "survivability", value: 1, condition: "in_cover" },
            { stat: "initiative", value: 1, phase: "movement" }
        ],
        abilities: [{ id: "additional_moves_after_deployment", value: 2, trigger: "after_deployment" }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 167,
        name: "Hans Baltzer",
        points: 6,
        type: "Radio Operator",
        effect: "Situational Awareness (+2 Initiative), Call for Vengeance (When this tank is destroyed, all other tanks in this platoon gain +1 Initiative until the end of the next turn).",
        modifiers: [{ stat: "initiative", value: 2 }],
        abilities: [{ id: "platoon_initiative_bonus_on_destruction", stat: "initiative", value: 1, target: "other_friendly_tanks", duration: "end_of_next_turn" }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 168,
        name: "Albrecht Dahl",
        points: 9,
        type: "Commander",
        effect: "Concealment (+1 Survivability while in Cover), Recon (+1 Initiative during the Movement Phase. At the start of the game, immediately after deployment, this tank may make up to two moves).",
        modifiers: [
            { stat: "survivability", value: 1, condition: "in_cover" },
            { stat: "initiative", value: 1, phase: "movement" }
        ],
        abilities: [{ id: "additional_moves_after_deployment", value: 2, trigger: "after_deployment" }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 169,
        name: "Hugo Christen",
        points: 9,
        type: "Commander",
        effect: "Mentor (+2 Initiative during the Movement Phase for every two crew cards attached to this tank), Eagle Eye (When shooting, this tank may roll one less attack die, then modify a Hit to a Critical Hit).",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement", per: 2, count: "crew_cards_including_this_card" }],
        abilities: [{ id: "modify_hit_to_critical", phase: "shooting", cost: { stat: "attack_dice", value: -1 } }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 170,
        name: "Hanna Scholtz",
        points: 9,
        type: "Commander",
        effect: "Concealment (+1 Survivability while in Cover), Sound Detection (+1 Survivability when defending against an SPG).",
        modifiers: [
            { stat: "survivability", value: 1, condition: "in_cover" },
            { stat: "survivability", value: 1, condition: "defending_against_spg" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 171,
        name: "Robert Bloch",
        points: 11,
        type: "Gunner",
        effect: "Designated Target (When shooting, the defending tank does not gain the In Cover bonus if it has already shot in this phase or has a movement token), Deadeye (Draw two critical cards for the first critical hit scored by this tank each turn. The shooting player chooses one of these to apply and discards the other).",
        modifiers: [],
        abilities: [
            { id: "ignore_cover_bonus", phase: "shooting", target: "defending_tank", condition: ["target_has_shot_this_phase", "target_has_movement_token"] },
            { id: "draw_two_critical_cards_choose_one", condition: "first_critical_hit_each_turn" }
        ],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 172,
        name: "Erwin Prenzel",
        points: 8,
        type: "Gunner",
        effect: "Snap Shot (Tank without Assault Gun: +2 Initiative during the Shooting Phase), Concealment (+1 Survivability while in Cover).",
        modifiers: [
            { stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 173,
        name: "Viktor Possinger",
        points: 6,
        type: "Commander",
        effect: "Repair (This tank may attempt to repair an additional critical card each turn), Sixth Sense (At the start of the Shooting Phase, roll a die. On a Hit or Critical Hit this tank may make a single move. This move does not increase its movement token).",
        modifiers: [],
        abilities: [
            { id: "additional_critical_repair", value: 1 },
            { id: "move_on_roll", trigger: "start_of_shooting_phase", success: ["hit", "critical_hit"], moves: 1, movement_token_change: 0 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 174,
        name: "Philip Stulpnagel",
        points: 12,
        type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the Movement Phase), Smooth Ride (When shooting, treat this tank's movement as one less when calculating its target's defence dice).",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "reduce_movement_for_target_defence", value: 1, phase: "shooting", target: "defending_tank" }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 175,
        name: "Wilhelm Lindemann",
        points: 8,
        type: "Driver",
        effect: "Off-Road Driving (+2 Initiative during the Movement Phase), Preventative Maintenance (When defending, this tank may modify a Hit to a Critical Hit).",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [{ id: "modify_defensive_hit_to_critical", trigger: "defending" }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 176,
        name: "Eva Becker",
        points: 9,
        type: "Driver",
        effect: "Preventative Maintenance (When defending, this tank may modify a Hit to a Critical Hit), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [],
        abilities: [
            { id: "modify_defensive_hit_to_critical", trigger: "defending" },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 177,
        name: "Bernold Knoke",
        points: 2,
        type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [
            { id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true },
            { id: "additional_critical_repair", value: 1 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 178,
        name: "Andreas Hartman",
        points: 2,
        type: "Loader",
        effect: "Adrenaline Rush (+1 Firepower while in-the-red), Firefighting (Re-roll a failed repair roll when repairing an Engine Fire critical card).",
        modifiers: [{ stat: "firepower", value: 1, condition: "in_the_red" }],
        abilities: [{ id: "reroll_failed_repair", critical: "engine_fire" }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 179,
        name: "Markus Theissen",
        points: 8,
        type: "Loader",
        effect: "Safe Stowage (+1 Initiative during the Shooting Phase. Discard to cancel an Ammo Damaged critical card), Intuition (At the beginning of the Shooting Phase, discard an Ammo upgrade card to gain +6 Initiative for the phase).",
        modifiers: [
            { stat: "initiative", value: 1, phase: "shooting" },
            { stat: "initiative", value: 6, phase: "shooting", condition: "discard_ammo_upgrade" }
        ],
        abilities: [{ id: "cancel_critical_card", critical: "ammo_damaged", uses: 1, requires_discard: true }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 180,
        name: "Iris Lahm",
        points: 7,
        type: "Loader",
        effect: "Adrenaline Rush (+1 Firepower while in-the-red), Concealment (+1 Survivability while in Cover).",
        modifiers: [
            { stat: "firepower", value: 1, condition: "in_the_red" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 181,
        name: "Greta Irrgang",
        points: 4,
        type: "Gunner",
        effect: "Snap Shot (Tank without Assault Gun: +2 Initiative during the Shooting Phase), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" }],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "German" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 182,
        name: "Anastasia Kalinina",
        points: 9,
        type: "Commander",
        effect: "Concealment (+1 Survivability while in Cover), Sound Detection (+1 Survivability when defending against an SPG).",
        modifiers: [
            { stat: "survivability", value: 1, condition: "in_cover" },
            { stat: "survivability", value: 1, condition: "defending_against_spg" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 183,
        name: "Nikita Ovsyanniko",
        points: 9,
        type: "Commander",
        effect: "Mentor (+2 Initiative during the Movement Phase for every two crew cards attached to this tank), Eagle Eye (When shooting, this tank may roll one less attack die, then modify a Hit to a Critical Hit).",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement", per: 2, count: "crew_cards_including_this_card" }],
        abilities: [{ id: "modify_hit_to_critical", phase: "shooting", cost: { stat: "attack_dice", value: -1 } }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 184,
        name: "Leon Khokhlov",
        points: 6,
        type: "Commander",
        effect: "Repair (This tank may attempt to repair an additional critical card each turn), Sixth Sense (At the start of the Shooting Phase, roll a die. On a Hit or Critical Hit this tank may make a single move. This move does not increase its movement token).",
        modifiers: [],
        abilities: [
            { id: "additional_critical_repair", value: 1 },
            { id: "move_on_roll", trigger: "start_of_shooting_phase", success: ["hit", "critical_hit"], moves: 1, movement_token_change: 0 }
        ],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 185,
        name: "Andrey Habiulin",
        points: 8,
        type: "Gunner",
        effect: "Snap Shot (Tank without Assault Gun: +2 Initiative during the Shooting Phase), Concealment (+1 Survivability while in Cover).",
        modifiers: [
            { stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" },
            { stat: "survivability", value: 1, condition: "in_cover" }
        ],
        abilities: [],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 186,
        name: "Maria Boyko",
        points: 4,
        type: "Gunner",
        effect: "Snap Shot (Tank without Assault Gun: +2 Initiative during the Shooting Phase), Repair (This tank may attempt to repair an additional critical card each turn).",
        modifiers: [{ stat: "initiative", value: 2, phase: "shooting", condition: "without_assault_gun" }],
        abilities: [{ id: "additional_critical_repair", value: 1 }],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 187,
        name: "Ivan Revinskiy",
        points: 11,
        type: "Gunner",
        effect: "Designated Target (When shooting, the defending tank does not gain the In Cover bonus if it has already shot in this phase or has a movement token), Deadeye (Draw two critical cards for the first critical hit scored by this tank each turn. The shooting player chooses one of these to apply and discards the other).",
        modifiers: [],
        abilities: [
            { id: "ignore_cover_bonus", phase: "shooting", target: "defending_tank", condition: ["target_has_shot_this_phase", "target_has_movement_token"] },
            { id: "draw_two_critical_cards_choose_one", condition: "first_critical_hit_each_turn" }
        ],
        restrictions: { allOf: [{ type: "nation", value: "Soviet" }] },
        removeAbilities: [],
        availability: "",
        unique: 1
    },
    {
        id: 188,
        name: "75mm Gun M17",
        points: 1,
        type: "Gun",
        effect: "+1 Initiative",
        modifiers: [{ stat: "initiative", value: 1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M24 Chaffee" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 189,
        name: "90mm AT Gun M3",
        points: 5,
        type: "Gun",
        effect: "+1 Firepower. -1 Initiative",
        modifiers: [{ stat: "firepower", value: 1 }, { stat: "initiative", value: -1 }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M18 Hellcat" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 190,
        name: "105mm Howitzer M2A1",
        points: 1,
        type: "Gun",
        effect: "+1 Initiative during Shooting Phase.",
        modifiers: [{ stat: "initiative", value: 1, phase: "shooting" }],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M7 Priest" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 191,
        name: "37mm Gun M5/M6",
        points: 2,
        type: "Gun",
        effect: "While Attacking this Tank may take -1 Firepower to ignore the Assault Gun rule.",
        modifiers: [],
        abilities: [],
        restrictions: { allOf: [{ type: "tank", value: "M3 Lee" }] },
        removeAbilities: [],
        availability: "",
        unique: 0
    },
    {
        id: 192, name: "Ford GAA", points: 2, type: "Engine",
        effect: "+2 Initiative during the Movement Phase",
        modifiers: [{ stat: "initiative", value: 2, phase: "movement" }],
        abilities: [], restrictions: { anyof: [{ type: "tank", value: "M4A3E2 Sherman Jumbo" }, { type: "tank", value: "M4A3E8 Sherman" }] },
        removeAbilities: [], availability: "", unique: 0
    }
    ],

    criticals: [
    {
        name: "Ammo Damaged",
        quantity: 2,
        damage: 3,
        effect: "Discard all ammo upgrade cards from this tank.",
        repairable: "No"
    }
    ]
};
