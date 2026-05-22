# 🎥 YouTube Watch Later Mass Deleter

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![Browser](https://img.shields.io/badge/Browser-Console-blue?logo=google-chrome)
![License](https://img.shields.io/badge/License-MIT-green)

A lightweight **JavaScript browser-console automation script** to remove videos from your YouTube **Watch Later** playlist automatically.

Since YouTube does **not provide a “Delete All” option** for Watch Later, this script automates the repetitive process of opening each video menu and clicking **Remove from Watch Later** for you.

---

## ✨ Features

- 🚀 Automatically removes videos from Watch Later
- ⚡ Fast and lightweight (no installation needed)
- 🔒 No third-party APIs or login required
- 🖱️ Simulates normal browser clicks
- 💻 Works directly in browser developer console
- 🛑 Can be stopped anytime

---

## 📌 How It Works

The script repeatedly performs the following actions:

1. Finds the **three-dot menu** of the top video
2. Opens the menu
3. Searches for **“Remove from Watch Later”**
4. Clicks the remove option
5. Waits for YouTube to update
6. Repeats until the playlist is empty

---

## 🛠 Requirements

Before using the script, make sure you have:

- A desktop browser:
  - Google Chrome
  - Microsoft Edge
  - Brave
  - Safari
- A YouTube account with videos in **Watch Later**
- Access to browser **Developer Console**

---

## 🚀 Usage

### Step 1: Open YouTube
Go to:

https://www.youtube.com

---

### Step 2: Open Watch Later Playlist
From the left sidebar, click:

**Library → Watch Later**

---

### Step 3: Open Browser Console

#### Windows / Linux
Press:

```text
F12
```

or

```text
Ctrl + Shift + I
```

#### Mac

```text
Cmd + Option + I
```

Then click the **Console** tab.

---

### Step 4: Paste and Run This Script

```javascript
(async () => {
    console.log("Starting Watch Later cleanup...");
    
    while (true) {
        // Find the three-dot menu button for the first video
        const menuButton = document.querySelector(
            '#primary ytd-playlist-video-renderer yt-icon-button.dropdown-trigger'
        );
        
        if (!menuButton) {
            console.log("No more videos found or playlist is empty!");
            break;
        }
        
        // Open menu
        menuButton.click();
        
        // Wait for menu to load
        await new Promise(resolve => setTimeout(resolve, 250));
        
        // Find menu items
        const menuItems = document.querySelectorAll(
            'tp-yt-iron-dropdown [role="menuitem"], ytd-menu-service-item-renderer'
        );
        
        let clicked = false;
        
        for (const item of menuItems) {
            const text = item.textContent.trim();
            
            if (text.includes("Remove from")) {
                item.click();
                clicked = true;
                break;
            }
        }
        
        if (!clicked) {
            console.log("Remove button not found. Scrolling...");
            window.scrollBy(0, 100);
        }
        
        // Wait before next deletion
        await new Promise(resolve => setTimeout(resolve, 400));
    }
})();
```

Press **Enter** to start.

---

## 🛑 How to Stop the Script

At any time, you can stop it using:

### Option 1: Refresh the page

```text
F5
```

or

```text
Ctrl + R
```

---

### Option 2: Stop from Console

```text
Ctrl + C
```

---

## 💡 Tips for Large Playlists

### Keep the Tab Active
Browsers may pause inactive tabs, slowing the script.

### If the Script Freezes
For very large playlists:

1. Refresh the page
2. Scroll down a little to preload videos
3. Run the script again

## 🔍 Troubleshooting

### Script does nothing

Possible reasons:

- You are not on the Watch Later page
- YouTube changed its HTML structure
- Browser blocked script execution

---

### “Remove” button not found

Try:

- Refreshing YouTube
- Scrolling down manually
- Running the script again

---

## 📜 Disclaimer

This script depends on YouTube’s current page structure. If YouTube updates its interface, selectors may need to be updated.

Use at your own risk.

---

## 🤝 Contributing

Feel free to improve:

- Speed optimization
- Better selectors
- Pause / resume support
- Error handling

Pull requests are welcome!

---

## 📄 License

MIT License — free to use and modify.

---

## ⭐ Support

If this project helped you, consider giving it a **star ⭐** on GitHub.
