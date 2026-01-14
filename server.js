// Simple Bible Chatbot Server
const express = require('express');
const cors = require('cors');
const app = express();

// Allow everyone to use our app
app.use(cors());
app.use(express.json());

// Store verses in memory
const bibleVerses = {
  love: [
    {ref: "John 3:16", text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."},
    {ref: "1 John 4:8", text: "Whoever does not love does not know God, because God is love."}
  ],
  peace: [
    {ref: "Philippians 4:7", text: "And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."},
    {ref: "John 14:27", text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives."}
  ],
  strength: [
    {ref: "Philippians 4:13", text: "I can do all this through him who gives me strength."},
    {ref: "Isaiah 40:31", text: "But those who hope in the LORD will renew their strength."}
  ],
  anxiety: [
    {ref: "Philippians 4:6", text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God."},
    {ref: "Matthew 6:34", text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself."}
  ]
};

// Daily reading plan
const readingPlan = [
  "Matthew 1-2", "Matthew 3-4", "Matthew 5-6", "Matthew 7-8",
  "Matthew 9-10", "Matthew 11-12", "Matthew 13-14"
];

// API 1: Get Bible verses
app.post('/api/chat', (req, res) => {
  const message = req.body.message.toLowerCase();
  
  let verses = [];
  let topic = "encouragement";
  
  if (message.includes('love') || message.includes('loved') || message.includes('relationship')) {
    verses = bibleVerses.love;
    topic = "love";
  } else if (message.includes('peace') || message.includes('calm') || message.includes('anxious')) {
    verses = bibleVerses.peace;
    topic = "peace";
  } else if (message.includes('strength') || message.includes('weak') || message.includes('tired')) {
    verses = bibleVerses.strength;
    topic = "strength";
  } else if (message.includes('worry') || message.includes('anxiety') || message.includes('stress')) {
    verses = bibleVerses.anxiety;
    topic = "peace";
  } else {
    verses = bibleVerses.love;
  }
  
  res.json({
    success: true,
    aiResponse: `Here are Bible verses about ${topic}:\n\n"${verses[0].text}" - ${verses[0].ref}\n\n"${verses[1].text}" - ${verses[1].ref}\n\n🙏 Prayer: Lord, thank You for Your Word. Help us find ${topic} in You. Amen.`,
    verses: verses,
    topic: topic
  });
});

// API 2: Get today's reading
app.get('/api/today', (req, res) => {
  const day = new Date().getDate() % 7;
  const reading = readingPlan[day] || readingPlan[0];
  
  res.json({
    success: true,
    reading: reading,
    day: day + 1,
    totalDays: 7,
    nextReading: readingPlan[(day + 1) % 7]
  });
});

// API 3: Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    message: 'Bible AI Chatbot is running!',
    timestamp: new Date().toISOString(),
    versesCount: Object.values(bibleVerses).flat().length
  });
});

// API 4: Test endpoint
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API is working!',
    endpoints: ['/api/chat', '/api/today', '/api/health']
  });
});

// Serve the frontend
app.use(express.static('public'));

// For any other route, serve the frontend
app.get('*', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Bible Chatbot running on port ${PORT}`);
  console.log(`🌍 Open: http://localhost:${PORT}`);
  console.log(`📖 API: http://localhost:${PORT}/api/health`);
});
