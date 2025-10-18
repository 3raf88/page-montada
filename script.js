 // Store like states
        const likeStates = {};

        function toggleLike(postId, button) {
            const likesSpan = document.getElementById('likes-' + postId);
            let currentLikes = parseInt(likesSpan.textContent);
            
            if (!likeStates[postId]) {
                likeStates[postId] = false;
            }
            
            if (likeStates[postId]) {
                currentLikes--;
                button.classList.remove('liked');
                button.querySelector('svg').setAttribute('fill', 'none');
            } else {
                currentLikes++;
                button.classList.add('liked');
                button.querySelector('svg').setAttribute('fill', 'currentColor');
            }
            
            likeStates[postId] = !likeStates[postId];
            likesSpan.textContent = currentLikes;
        }

        function changeTab(tabName, button) {
            // Remove active class from all tabs
            const tabs = document.querySelectorAll('.tab');
            tabs.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked tab
            button.classList.add('active');
            
            // Hide all content
            document.getElementById('postsContent').style.display = 'none';
            document.getElementById('trendingContent').style.display = 'none';
            document.getElementById('groupsContent').style.display = 'none';
            
            // Show selected content
            document.getElementById(tabName + 'Content').style.display = 'block';
        }