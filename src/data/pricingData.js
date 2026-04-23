import { CheckIcon } from "lucide-react";

export const pricingData = [
    {
        title: "Free Plan",
        price: 0,
        features: [
            { name: "3 AI Synopsis Generations", icon: CheckIcon },
            { name: "Basic Project Structure", icon: CheckIcon },
            { name: "Limited AI Quality", icon: CheckIcon },
            { name: "PDF Download", icon: CheckIcon },
            { name: "Community Support", icon: CheckIcon },
        ],
        buttonText: "Start Free",
    },
    {
        title: "Pro Plan",
        price: 49,
        mostPopular: true,
        features: [
            { name: "30 AI Generations / Month", icon: CheckIcon },
            { name: "Full 40–50 Page Synopsis", icon: CheckIcon },
            { name: "High Quality AI Content", icon: CheckIcon },
            { name: "PDF Download Enabled", icon: CheckIcon },
            { name: "Diagrams + Viva Questions", icon: CheckIcon },
            { name: "Priority Support", icon: CheckIcon },
        ],
        buttonText: "Upgrade to Pro",
    },
    {
        title: "Premium Plan",
        price: 99,
        features: [
            { name: "Unlimited Generations", icon: CheckIcon },
            { name: "Best AI Quality Output", icon: CheckIcon },
            { name: "Instant PDF Download", icon: CheckIcon },
            { name: "Advanced Diagrams & Formatting", icon: CheckIcon },
            { name: "Viva + PPT + Extra Content", icon: CheckIcon },
            { name: "24/7 Premium Support", icon: CheckIcon },
        ],
        buttonText: "Go Premium",
    }
];