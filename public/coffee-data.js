/**
 * Comprehensive Coffee Bean Varieties Database
 * Complete catalog of coffee species, varieties, and cultivars
 */

const coffeeDatabase = {
    // ========== COFFEA ARABICA ==========
    arabica: {
        name: "Coffea Arabica",
        description: "The most popular coffee species, accounting for 60-70% of global production",

        // Typica Group - The Original Arabica
        typica: {
            name: "Typica Group",
            description: "Ancient lineage, excellent quality but low productivity",
            varieties: [
                { name: "Typica", origin: "Ethiopia/Yemen", notes: "The original Arabica ancestor" },
                { name: "Blue Mountain", origin: "Jamaica", notes: "Jamaican Typica variant, highly prized" },
                { name: "Sumatra", origin: "Indonesia", notes: "Indonesian adapted Typica" },
                { name: "Java", origin: "Indonesia", notes: "Classic Indonesian variety" },
                { name: "Kona", origin: "Hawaii", notes: "Hawaiian environment adaptation" },
                { name: "Maragogype", origin: "Brazil", notes: "Elephant bean - very large beans" },
                { name: "Bergendal", origin: "Indonesia", notes: "Surviving Typica variant" },
                { name: "San Ramon", origin: "Costa Rica", notes: "Dwarf Typica mutation" },
                { name: "Pache", origin: "Guatemala", notes: "Guatemalan Typica mutation" },
                { name: "Villalobos", origin: "Costa Rica", notes: "Costa Rican Typica variant" },
                { name: "Pluma Hidalgo", origin: "Mexico", notes: "Mexican Typica" },
                { name: "K7", origin: "Kenya", notes: "Kenyan Typica selection" }
            ]
        },

        // Bourbon Group - Sweet & Balanced
        bourbon: {
            name: "Bourbon Group",
            description: "Natural Typica mutation, sweeter with better body",
            varieties: [
                { name: "Red Bourbon", origin: "Réunion Island", notes: "Classic bourbon with red cherries" },
                { name: "Yellow Bourbon", origin: "Brazil", notes: "Yellow cherry variant" },
                { name: "Orange Bourbon", origin: "Brazil", notes: "Orange cherry variant" },
                { name: "Pink Bourbon", origin: "Colombia", notes: "Rare pink cherry variant" },
                { name: "Caturra", origin: "Brazil", notes: "Dwarf bourbon mutation, high productivity" },
                { name: "Villa Sarchi", origin: "Costa Rica", notes: "Costa Rican bourbon mutation" },
                { name: "Pacas", origin: "El Salvador", notes: "Salvadoran bourbon mutation" },
                { name: "Tekisic", origin: "El Salvador", notes: "Salvadoran bourbon selection" },
                { name: "Pointu / Laurina", origin: "Réunion Island", notes: "Low caffeine bourbon mutation" },
                { name: "SL28", origin: "Kenya", notes: "Drought resistant, exceptional acidity" },
                { name: "SL34", origin: "Kenya", notes: "High altitude selection" },
                { name: "French Mission", origin: "East Africa", notes: "Early bourbon plantings" },
                { name: "Mayaguez", origin: "Puerto Rico", notes: "African to Puerto Rican transfer" },
                { name: "Mokka / Mocha", origin: "Yemen", notes: "Very small, round beans" }
            ]
        },

        // Natural & Artificial Hybrids
        hybrids: {
            name: "Hybrid Varieties",
            description: "Crosses for improved quality and productivity",
            varieties: [
                { name: "Mundo Novo", origin: "Brazil", notes: "Typica × Bourbon natural hybrid" },
                { name: "Catuai", origin: "Brazil", notes: "Mundo Novo × Caturra, disease resistant" },
                { name: "Pacamara", origin: "El Salvador", notes: "Pacas × Maragogype, large beans, excellent flavor" },
                { name: "Maracaturra", origin: "Nicaragua", notes: "Maragogype × Caturra" },
                { name: "Acaia", origin: "Brazil", notes: "Mundo Novo selection, large beans" },
                { name: "Rubi", origin: "Brazil", notes: "Mundo Novo × Catuai" }
            ]
        },

        // Timor Hybrid - Disease Resistant
        timorHybrids: {
            name: "Timor Hybrid Lineage",
            description: "Arabica × Robusta crosses for leaf rust resistance",
            varieties: [
                { name: "Hibrido de Timor", origin: "Timor-Leste", notes: "Arabica × Robusta natural hybrid, disease resistance source" },
                { name: "Catimor", origin: "Portugal/Brazil", notes: "Caturra × Timor Hybrid (T8667, T5175, 129 strains)" },
                { name: "Sarchimor", origin: "Costa Rica", notes: "Villa Sarchi × Timor Hybrid" },
                { name: "Castillo", origin: "Colombia", notes: "Colombian rust-resistant variety" },
                { name: "Colombia", origin: "Colombia", notes: "Pre-Castillo Colombian variety" },
                { name: "Tabi", origin: "Colombia", notes: "Typica × Bourbon × Timor, excellent flavor" },
                { name: "Ruiru 11", origin: "Kenya", notes: "Compact, disease resistant" },
                { name: "Batian", origin: "Kenya", notes: "Latest Kenyan variety, SL28 quality + disease resistance" },
                { name: "Costa Rica 95", origin: "Costa Rica", notes: "Catimor lineage" },
                { name: "IHCAFE 90", origin: "Honduras", notes: "Honduran Catimor" },
                { name: "Lempira", origin: "Honduras", notes: "Honduran Catimor strain" },
                { name: "Parainema", origin: "Honduras", notes: "Sarchimor lineage, Cup of Excellence winner" },
                { name: "Marsellesa", origin: "Central America", notes: "Sarchimor strain" },
                { name: "Obata", origin: "Brazil", notes: "Villa Sarchi × Timor" },
                { name: "Tupi", origin: "Brazil", notes: "Similar to Obata" },
                { name: "Icatu", origin: "Brazil", notes: "Arabica × Robusta backcross to Arabica" },
                { name: "Oro Azteca", origin: "Mexico", notes: "Mexican Catimor" },
                { name: "Anacafe 14", origin: "Guatemala", notes: "Pacamara × Sarchimor" }
            ]
        },

        // Ethiopian & Sudanese Landraces
        ethiopian: {
            name: "Ethiopian & Sudanese Landraces",
            description: "Wild and heirloom varieties from coffee's birthplace",
            varieties: [
                { name: "Geisha / Gesha", origin: "Ethiopia/Panama", notes: "Ultra-premium, floral jasmine notes" },
                { name: "Rume Sudan", origin: "Sudan", notes: "Boma Plateau origin, exceptional quality" },
                { name: "Wush Wush", origin: "Ethiopia", notes: "Geisha-like quality" },
                { name: "JARC 74110", origin: "Ethiopia", notes: "Ethiopian research selection" },
                { name: "JARC 74112", origin: "Ethiopia", notes: "Ethiopian research selection" },
                { name: "JARC 74158", origin: "Ethiopia", notes: "Ethiopian research selection" },
                { name: "JARC 74165", origin: "Ethiopia", notes: "Ethiopian research selection" },
                { name: "Kurume", origin: "Ethiopia", notes: "Yirgacheffe landrace" },
                { name: "Wolisho", origin: "Ethiopia", notes: "Ethiopian heirloom" },
                { name: "Dega", origin: "Ethiopia", notes: "Ethiopian heirloom" }
            ]
        },

        // F1 Hybrids - Next Generation
        f1Hybrids: {
            name: "F1 Hybrids",
            description: "Laboratory-designed first generation hybrids with superior traits",
            varieties: [
                { name: "Centroamericano", origin: "Lab-bred", notes: "Rume Sudan × Sarchimor, must be cloned" },
                { name: "Starmaya", origin: "Lab-bred", notes: "Advanced F1 hybrid" },
                { name: "Evaluna", origin: "Lab-bred", notes: "Advanced F1 hybrid" }
            ]
        }
    },

    // ========== COFFEA CANEPHORA (ROBUSTA) ==========
    canephora: {
        name: "Coffea Canephora (Robusta)",
        description: "Higher caffeine, more bitter, disease resistant - 30-40% of global production",
        varieties: [
            { name: "Erecta", origin: "Central Africa", notes: "Upright growth pattern" },
            { name: "Nganda", origin: "Central Africa", notes: "Spreading growth pattern" },
            { name: "Conilon", origin: "Brazil", notes: "Brazilian name for Robusta, most cultivated" },
            { name: "BP 358", origin: "Indonesia", notes: "Indonesian research variety" },
            { name: "BP 409", origin: "Indonesia", notes: "Indonesian research variety" },
            { name: "IF Series", origin: "Côte d'Ivoire", notes: "West African selections" },
            { name: "Old Paradenia", origin: "India", notes: "Indian Robusta lineage" }
        ]
    },

    // ========== OTHER RARE SPECIES ==========
    otherSpecies: {
        name: "Other Coffee Species",
        description: "Rare and experimental coffee species",
        varieties: [
            {
                name: "Coffea Liberica",
                origin: "Liberia/Philippines",
                notes: "Barako coffee, smoky woody flavor, larger cherries",
                commercial: "Limited (Philippines, Malaysia)"
            },
            {
                name: "Coffea Excelsa",
                origin: "Central Africa",
                notes: "Reclassified as Liberica variant, tart fruity notes",
                commercial: "Very limited"
            },
            {
                name: "Coffea Eugenioides",
                origin: "East Africa",
                notes: "Arabica parent species, very low caffeine, sweet",
                commercial: "Experimental"
            },
            {
                name: "Coffea Racemosa",
                origin: "Mozambique",
                notes: "Low caffeine, woody notes",
                commercial: "Experimental"
            },
            {
                name: "Coffea Stenophylla",
                origin: "West Africa",
                notes: "Climate-change resistant, Arabica-like flavor, promising future",
                commercial: "Under development"
            },
            {
                name: "Coffea Charrieriana",
                origin: "Cameroon",
                notes: "Only naturally caffeine-free coffee species",
                commercial: "Research only"
            },
            {
                name: "Aramosa",
                origin: "Lab-bred",
                notes: "Arabica × Racemosa hybrid",
                commercial: "Experimental"
            }
        ]
    },

    // ========== FLAVOR PROFILES BY REGION ==========
    flavorProfiles: {
        africa: {
            region: "Africa",
            characteristics: "Bright acidity, floral, fruity, wine-like",
            countries: ["Ethiopia", "Kenya", "Rwanda", "Burundi", "Tanzania"]
        },
        centralAmerica: {
            region: "Central America",
            characteristics: "Balanced, chocolate, nutty, bright",
            countries: ["Guatemala", "Costa Rica", "Honduras", "El Salvador", "Nicaragua"]
        },
        southAmerica: {
            region: "South America",
            characteristics: "Nutty, chocolatey, low acidity, sweet",
            countries: ["Brazil", "Colombia", "Peru", "Ecuador"]
        },
        asia: {
            region: "Asia-Pacific",
            characteristics: "Earthy, spicy, full-bodied, herbal",
            countries: ["Indonesia", "Vietnam", "India", "Papua New Guinea", "Yemen"]
        }
    },

    // ========== PROCESSING METHODS ==========
    processing: {
        washed: {
            name: "Washed / Wet Process",
            description: "Clean, bright, acidic - highlights origin character"
        },
        natural: {
            name: "Natural / Dry Process",
            description: "Fruity, wine-like, heavy body - traditional method"
        },
        honey: {
            name: "Honey / Pulped Natural",
            description: "Sweet, balanced - between washed and natural"
        },
        anaerobic: {
            name: "Anaerobic Fermentation",
            description: "Complex, funky, experimental - modern innovation"
        }
    },

    // ========== ROAST LEVELS ==========
    roastLevels: {
        light: "Light - Bright acidity, complex flavors, tea-like",
        medium: "Medium - Balanced, sweet, chocolate notes",
        mediumDark: "Medium-Dark - Caramel, less acidity, fuller body",
        dark: "Dark - Bold, smoky, low acidity, bittersweet"
    }
};

// Export for use in modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = coffeeDatabase;
}

// Console log for verification
console.log('☕ Coffee Database Loaded:', Object.keys(coffeeDatabase));
console.log(`📊 Total Arabica Typica varieties: ${coffeeDatabase.arabica.typica.varieties.length}`);
console.log(`📊 Total Arabica Bourbon varieties: ${coffeeDatabase.arabica.bourbon.varieties.length}`);
console.log(`📊 Total Timor Hybrids: ${coffeeDatabase.arabica.timorHybrids.varieties.length}`);
console.log(`📊 Total Ethiopian Landraces: ${coffeeDatabase.arabica.ethiopian.varieties.length}`);
console.log(`📊 Total Robusta varieties: ${coffeeDatabase.canephora.varieties.length}`);
console.log(`📊 Total Other Species: ${coffeeDatabase.otherSpecies.varieties.length}`);

// Interactive function to search varieties
function searchCoffeeVariety(searchTerm) {
    const results = [];
    const term = searchTerm.toLowerCase();

    // Search through all categories
    Object.values(coffeeDatabase.arabica).forEach(category => {
        if (category.varieties) {
            category.varieties.forEach(variety => {
                if (variety.name.toLowerCase().includes(term) ||
                    variety.origin.toLowerCase().includes(term) ||
                    variety.notes.toLowerCase().includes(term)) {
                    results.push({
                        ...variety,
                        category: category.name
                    });
                }
            });
        }
    });

    coffeeDatabase.canephora.varieties.forEach(variety => {
        if (variety.name.toLowerCase().includes(term) ||
            variety.origin.toLowerCase().includes(term) ||
            variety.notes.toLowerCase().includes(term)) {
            results.push({
                ...variety,
                category: 'Robusta'
            });
        }
    });

    coffeeDatabase.otherSpecies.varieties.forEach(variety => {
        if (variety.name.toLowerCase().includes(term) ||
            variety.origin.toLowerCase().includes(term) ||
            variety.notes.toLowerCase().includes(term)) {
            results.push({
                ...variety,
                category: 'Other Species'
            });
        }
    });

    return results;
}

// Make search function globally available
window.searchCoffeeVariety = searchCoffeeVariety;
window.coffeeDatabase = coffeeDatabase;
