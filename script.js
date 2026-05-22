(async () => {
    console.log("Starting Watch Later cleanup...");
    
    while (true) {
        // Find the three-dot menu button for the first video in the list
        const menuButton = document.querySelector('#primary ytd-playlist-video-renderer yt-icon-button.dropdown-trigger');
        
        if (!menuButton) {
            console.log("No more videos found or playlist is empty!");
            break;
        }
        
        // Click the three dots to open the dropdown menu
        menuButton.click();
        
        // Wait a brief moment for the menu to physically render in the DOM
        await new Promise(resolve => setTimeout(resolve, 250));
        
        // Find all options inside the opened dropdown menu
        const menuItems = document.querySelectorAll('tp-yt-iron-dropdown [role="menuitem"], ytd-menu-service-item-renderer');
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
            console.log("Could not find the 'Remove' button. Trying to scroll down...");
            window.scrollBy(0, 100);
        }
        
        // Wait for YouTube to process the deletion before moving to the next one
        await new Promise(resolve => setTimeout(resolve, 400));
    }
})();
