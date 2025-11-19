export interface Manufacturer {
    slug: string;
    name: string;
    seo: {
        title: string;
        description: string;
    };
}

export const manufacturers: Manufacturer[] = [
    {
        slug: "byd",
        name: "BYD",
        seo: {
            title: "BYD VIN Decoder | Free BYD VIN Check & History Report",
            description: "Free BYD VIN decoder and VIN check service. Get comprehensive vehicle history reports for BYD Atto, Seal, Han, Dolphin, Tang, and Song. Professional BYD VIN lookup with manufacturing details, specifications, and accident history for all BYD electric and hybrid vehicles worldwide."
        }
    },
    {
        slug: "great-wall-motors",
        name: "Great Wall Motors",
        seo: {
            title: "Great Wall VIN Decoder | Free GWM VIN Check & History",
            description: "Professional Great Wall Motors (GWM) VIN decoder and free VIN check. Get comprehensive vehicle history reports for Haval, Ora, Tank, Wey, Poer, and all Great Wall models. Complete GWM VIN lookup service worldwide."
        }
    },
    {
        slug: "changan",
        name: "Changan",
        seo: {
            title: "Changan VIN Decoder | Free Changan VIN Check & History",
            description: "Professional Changan VIN decoder and free VIN check service. Get comprehensive vehicle history reports for Changan CS75, CS95, UNI-T, and all Changan Automobile models including passenger cars and commercial vehicles worldwide."
        }
    },
    {
        slug: "geely",
        name: "Geely",
        seo: {
            title: "Geely VIN Decoder | Free Geely VIN Check & History Reports",
            description: "Professional Geely VIN decoder and free VIN check service. Get complete vehicle history reports for all Geely models including Coolray, Atlas, Zeekr, Lynk & Co. Covers Volvo, Polestar, and other Geely-owned brands worldwide."
        }
    },
    {
        slug: "chery",
        name: "Chery",
        seo: {
            title: "Chery VIN Decoder | Free Chery VIN Check",
            description: "Free Chery VIN decoder and VIN check. Get a comprehensive vehicle history report for any Chery model, including Tiggo and Arrizo."
        }
    },
    {
        slug: "saic-motor",
        name: "SAIC Motor",
        seo: {
            title: "SAIC Motor VIN Decoder | Free SAIC VIN Check",
            description: "Decode any SAIC Motor VIN for free. Get vehicle history and specifications for MG, Roewe, Maxus, and other SAIC brands."
        }
    },
    {
        slug: "dongfeng-motor-corporation",
        name: "Dongfeng",
        seo: {
            title: "Dongfeng VIN Decoder | Free Dongfeng VIN Check",
            description: "Free Dongfeng VIN decoder. Get a comprehensive vehicle history report for any Dongfeng model, including passenger and commercial vehicles."
        }
    },
    {
        slug: "baic",
        name: "BAIC",
        seo: {
            title: "BAIC VIN Decoder | Free BAIC VIN Check",
            description: "Perform a free BAIC VIN check. Our BAIC VIN decoder provides detailed information for all BAIC models and sub-brands like Arcfox."
        }
    },
    {
        slug: "faw-group",
        name: "FAW Group",
        seo: {
            title: "FAW VIN Decoder | Free FAW Group VIN Check",
            description: "Decode your FAW Group VIN for free with our FAW VIN decoder. Get vehicle history for Hongqi, Bestune, and other FAW brands."
        }
    },
    {
        slug: "jetour",
        name: "Jetour",
        seo: {
            title: "Jetour VIN Decoder | Free Jetour VIN Check UAE & Worldwide",
            description: "Professional Jetour VIN decoder and free VIN check service. Get comprehensive vehicle history reports for Jetour X70, X90, Dashing, and all Jetour models. Popular in UAE, Middle East, and global markets."
        }
    },
    {
        slug: "volvo",
        name: "Volvo",
        seo: {
            title: "Volvo VIN Decoder | Volvo China VIN Check",
            description: "Free Volvo VIN decoder. While a Swedish brand, many Volvos are manufactured in China. Check your Volvo's history and specifications here."
        }
    }
];

export const getManufacturerBySlug = (slug: string): Manufacturer | undefined => {
    return manufacturers.find(m => m.slug === slug);
};
