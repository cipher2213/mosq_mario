# 🦟 Mosquito Smash

A fun and fast-paced browser-based game where you smash mosquitoes before time runs out!

## 🎮 Game Description

Mosquito Smash is an interactive clicking game where mosquitoes randomly appear on the screen, and your goal is to click on them as fast as possible within 30 seconds. Each successful click increases your score. Test your reflexes and try to beat your high score!

## ✨ Features

- **Simple & Addictive Gameplay**: Click on mosquitoes as they appear randomly on the screen
- **30-Second Timer**: Race against the clock to maximize your score
- **Score Tracking**: Keep track of how many mosquitoes you've squashed
- **Responsive Design**: Clean and modern UI with smooth animations
- **Game Over Modal**: View your final score and easily restart the game
- **Visual Feedback**: Mosquitoes scale up on hover for better targeting

## 🚀 How to Play

1. Click the **Start Game** button to begin
2. Mosquitoes will start appearing randomly in the game area
3. Click on each mosquito to smash it and earn points
4. You have 30 seconds to smash as many mosquitoes as possible
5. When time runs out, your final score is displayed
6. Click **Play Again** to start a new game

## 🛠️ Technologies Used

- **HTML5**: Structure and layout
- **CSS3**: Styling, animations, and responsive design
- **JavaScript**: Game logic, event handling, and DOM manipulation

## 📁 Project Structure

```
mosquito-game/
├── index.html          # Main HTML file
├── script.js           # Game logic and functionality
├── style.css           # Styling and animations
├── assets/
│   └── mosquito.png    # Mosquito image asset
└── README.md          # Project documentation
```

## 💻 Installation & Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/mosquito-game.git
   ```

2. Navigate to the project directory:
   ```bash
   cd mosquito-game
   ```

3. Open `index.html` in your web browser:
   - Double-click the file, or
   - Use a local server (recommended for development)

No additional dependencies or build steps required!

## 🎯 Game Mechanics

- **Mosquito Spawn Rate**: A new mosquito appears every 800ms
- **Mosquito Lifespan**: Each mosquito disappears after 1 second if not clicked
- **Game Duration**: 30 seconds per round
- **Scoring**: +1 point for each mosquito clicked

## 🎨 Customization

You can easily customize the game by modifying:

- **Timer duration**: Change the `time` variable in `script.js`
- **Spawn rate**: Adjust the interval in the `setInterval(spawnMosquito, 800)` call
- **Mosquito size**: Modify the `width` property in `.mosquito` class in `style.css`
- **Colors & styling**: Edit `style.css` to match your preferred theme

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🎉 Future Enhancements

Potential features to add:
- Different difficulty levels
- High score persistence using localStorage
- Sound effects
- Multiple mosquito types with different point values
- Power-ups and bonuses
- Leaderboard system

---

**Enjoy playing Mosquito Smash! 🦟💥**
