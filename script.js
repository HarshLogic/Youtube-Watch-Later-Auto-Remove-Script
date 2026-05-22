(async () => {
    console.log("Starting Watch Later cleanup...");
    
    while (true) {
        const menuButton = document.querySelector('#primary ytd-playlist-video-renderer yt-icon-button.dropdown-trigger');
        
        if (!menuButton) {
            console.log("No more videos found or playlist is empty!");
            break;
        }
        
        menuButton.click();
        
        await new Promise(resolve => setTimeout(resolve, 250));
        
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
            console.log("Could not find the 'Remove' button. Trying to scroll down.");
            window.scrollBy(0, 100);
        }
        
        await new Promise(resolve => setTimeout(resolve, 400));
    }
})();
