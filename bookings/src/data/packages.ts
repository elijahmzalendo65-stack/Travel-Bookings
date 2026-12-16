import type { TravelPackage } from "../types";

export const travelPackages: (TravelPackage & { image: string; includes: string[] })[] = [
    {
        id: "p1",
        destinationId: "d1",
        title: "Maasai Mara Safari Adventures",
        description: "A memorable wildlife safari with guided game drives",
        duration: "3 Days / 2 Nights",
        price: "28500",
        availableSeats: "12",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900",

        includes: [
            "Transport from Nairobi",
            "Accommodation",
            "Professional tour guide",
            "Game drives",
            "Selected meals",
        ],
    },
    {
        id: "p2",
        destinationId: "d2",
        title: "Diani Beach Holiday",
        description: "A relaxing coastal gateway with beach activities",
        duration: "4 Days / 3 Nights",
        price: "32000",
        availableSeats: "8",
        image: "https.//images.unspalsh.com/photo-1500375592092-40eb2168fd21?w=900",

        includes: [
            "Accommodation",
            "Breakfast",
            "Airport transfers",
            "Beach activites",  
        ],

    },
    {
        id: "p3",
        destinationId: "d3",
        title: "Amboseli Wildlife Experience",
        description: "Explore Amboseli's wildlife and iconic mountain",
        duration: "2 Days / 1 Nights",
        price: "18500",
        availableSeats: "10",
        image: "https.//images.unspalsh.com/photo-1516026672322-bc52d61q55d5?w=900",

        includes: [
            "Transport",
            "Accommodation",
            "Park Visit",
            "Tour guide",
            "Selected Meals",  
        ],  
    },
    {
        id: "p4",
        destinationId: "d4",
        title: "Naivasha Nature Escape",
        description: "Enjoy a peaceful getway surrounded by nature",
        duration: "2 Days / 1 Nights",
        price: "12500",
        availableSeats: "15",
         image: "https.//images.unspalsh.com/photo-1470770841072-f978cf4d019e?w=900",

        includes: [
            "Transport",
            "Accommodation",
            "Park Visit",
            "Boat ride",
            "Breakfast",  
        ], 
        
    },
    {
        id: "p5",
        destinationId: "d5",
        title: "Mount Kenya Adventure",
        description: "Discover spectacular mountain scenery and spectacular mountain scenery and hiking trails",
        duration: "3 Days / 2 Nights",
        price: "26000",
        availableSeats: "7",
        image: "https.//images.unspalsh.com/photo-1464822759023-fed622ff2c3b?w=900",

        includes: [
            "Transport",
            "Mountain guide",
            "Accommodation",
            "Meals",
        ],    
    },
    {
        id: "p6",
        destinationId: "d6",
        title: "Nairobi Wildlife Day Trip",
        description: "A convinient day trip to see wildlife near Nairobi",
        duration: "1 Day",
        price: "8500",
        availableSeats: "20",
        image: "https.//images.unspalsh.com/photo-1535338454770-8be927b5a00b?w=900",

        includes: [
            "Transport",
            "Tour guide",
            "Game drive",
            "Bottled water",
        ],
    },
];