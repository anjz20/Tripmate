"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleChatMessage = void 0;
const handleChatMessage = (req, res) => {
    const { message } = req.body;
    const userText = (message || '').trim().toLowerCase();
    let replyText = "I'm your Cuttack Concierge. I can help you find hidden spots, check auto transit fares, or fine-tune your itinerary to match your budget perfectly.";
    let suggestedChips = [
        'Show Dahibara spots under ₹100',
        'Barabati + Silver Filigree route',
        'Quiet sunset spots near Mahanadi',
        'Check auto fares',
    ];
    let stopsPreview;
    if (userText.includes('dahibara') || userText.includes('food') || userText.includes('eat')) {
        replyText =
            'Here are 3 authentic local culinary stops under ₹250 total. Locals especially recommend visiting Bapi in the morning for the freshest spicy ghugni broth!';
        stopsPreview = [
            {
                stepNumber: 1,
                tag: 'Culinary Starter',
                title: "Bapi's Dahibara",
                location: 'Bidanasi, Near Barabati Fort',
                time: '12:30 PM',
                cost: '₹40 plate',
                note: 'Must ask for extra spicy aloodum gravy & dahi pani',
                rating: 4.9,
                imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80',
            },
            {
                stepNumber: 2,
                tag: 'Heritage Craft',
                title: 'Tarakasi Silver Filigree',
                location: 'Choudhury Bazar Artisan Guild',
                time: '2:30 PM',
                cost: 'Free Entry',
                note: 'Live metal weaving demonstration',
                rating: 4.8,
                imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80',
            },
            {
                stepNumber: 3,
                tag: 'River Solitude',
                title: 'Mahanadi Ghat Sunset',
                location: 'Gadagadia Ghat & Clay Chai',
                time: '5:00 PM',
                cost: '₹30 matka chai',
                note: 'Golden hour breeze, peaceful steps',
                rating: 4.8,
                imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=400&q=80',
            },
        ];
    }
    else if (userText.includes('sunset') || userText.includes('river') || userText.includes('calm')) {
        replyText =
            'Gadagadia Ghat and Naraj Barrage are breathtaking at 5:00 PM. The breeze off the Mahanadi is cool and tranquil. Grab a ₹10 ginger tea in an earthen pot and watch kingfishers.';
        suggestedChips = [
            'Directions to Gadagadia Ghat',
            'Add sunset chai stop to plan',
            'View nearby street snacks',
        ];
    }
    else if (userText.includes('auto') || userText.includes('transit') || userText.includes('fare')) {
        replyText =
            'Auto fare guide for Cuttack: Shared autos typically cost ₹15–₹30 per hop across main routes. Reserved autos are ₹80–₹120 between Bidanasi, Jobra, and Ranihat. Most drivers accept UPI QR codes.';
        suggestedChips = ['Mo Bus routes', 'Plan full day with autos', 'Budget breakdown'];
    }
    else if (userText.length > 0) {
        replyText = `Looking into "${message}" for you! Factoring in auto transit and crowd levels around Cuttack's heritage spots.`;
    }
    const responseMessage = {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: replyText,
        suggestedChips,
        stopsPreview,
    };
    return res.json({
        success: true,
        message: responseMessage,
    });
};
exports.handleChatMessage = handleChatMessage;
