// ===================================
// PROJECTS PAGE FUNCTIONALITY
// ===================================

// Project data for modal content
const projectData = {
    angkor: {
        title: 'Angkor Forest Revival',
        category: 'Tree-Planting',
        image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800',
        stats: {
            trees: '5,000 trees',
            volunteers: '200 volunteers',
            area: '50 hectares',
            duration: 'Ongoing since 2024'
        },
        description: 'Restoring the forests around Angkor Wat with native tree species to preserve this UNESCO heritage site for future generations.',
        fullContent: `
            <h3>Project Overview</h3>
            <p>The Angkor Forest Revival project is our flagship reforestation initiative, focused on restoring the natural forest ecosystem around the Angkor Archaeological Park. This ambitious program aims to plant 10,000 native trees over the next two years.</p>
            
            <h3>Our Approach</h3>
            <p>We work closely with local communities, archaeologists, and environmental scientists to ensure that our tree planting efforts complement the historical significance of the site while providing maximum ecological benefit.</p>
            
            <p>Native species including dipterocarp, palm, and various fruit trees are carefully selected and planted in strategic locations. Each tree is monitored and maintained by dedicated volunteers to ensure high survival rates.</p>
            
            <h3>Impact</h3>
            <ul>
                <li>Improved air quality around the temple complex</li>
                <li>Enhanced wildlife habitat and biodiversity</li>
                <li>Natural shade and cooling for visitors</li>
                <li>Soil erosion prevention</li>
                <li>Educational opportunities for local schools</li>
            </ul>
            
            <h3>Get Involved</h3>
            <p>Join our monthly tree planting events! We welcome volunteers of all ages and backgrounds. All necessary equipment and training is provided.</p>
        `
    },
    mangrove: {
        title: 'Mangrove Restoration Project',
        category: 'Tree-Planting',
        image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800',
        stats: {
            trees: '3,500 mangroves',
            volunteers: '150 volunteers',
            coastline: '8 kilometers',
            duration: '2 years'
        },
        description: 'Planting mangroves along Cambodia\'s coastline to protect against erosion and provide habitat for marine life.',
        fullContent: `
            <h3>Why Mangroves Matter</h3>
            <p>Mangrove forests are critical coastal ecosystems that provide storm protection, prevent erosion, and serve as nurseries for fish and other marine species. Cambodia has lost significant mangrove coverage over recent decades, making restoration efforts essential.</p>
            
            <h3>Our Work</h3>
            <p>Our coastal teams work with fishing communities to plant and maintain mangrove seedlings in designated restoration zones. The project has already shown remarkable success with an 85% survival rate.</p>
            
            <h3>Community Benefits</h3>
            <ul>
                <li>Enhanced coastal protection from storms and erosion</li>
                <li>Increased fish populations benefiting local fishermen</li>
                <li>Carbon sequestration helping combat climate change</li>
                <li>Ecotourism opportunities</li>
            </ul>
        `
    },
    urban: {
        title: 'Urban Green Spaces',
        category: 'Tree-Planting',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
        stats: {
            trees: '2,200 trees',
            volunteers: '180 volunteers',
            parks: '15 parks',
            coverage: 'Phnom Penh city'
        },
        description: 'Creating green parks and planting shade trees in Phnom Penh to combat urban heat and improve air quality.',
        fullContent: `
            <h3>Greening the Capital</h3>
            <p>As Phnom Penh grows, maintaining green spaces becomes increasingly important for the health and wellbeing of residents. Our Urban Green Spaces initiative brings nature back to the city.</p>
            
            <h3>What We\'re Doing</h3>
            <p>We transform vacant lots into community parks, plant street trees for shade, and create pocket gardens in dense neighborhoods. Each location is carefully planned with community input.</p>
            
            <h3>Benefits</h3>
            <ul>
                <li>Reduced urban heat island effect</li>
                <li>Improved air quality</li>
                <li>Community gathering spaces</li>
                <li>Mental health benefits</li>
                <li>Habitat for urban wildlife</li>
            </ul>
        `
    },
    coastal: {
        title: 'Coastal Clean Cambodia',
        category: 'Clean-Up',
        image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800',
        stats: {
            waste: '8 tons collected',
            volunteers: '300 participants',
            events: '12 monthly cleanups',
            beaches: '6 beach locations'
        },
        description: 'Monthly beach and coastal cleanup events to protect marine life and keep our beautiful coastlines pristine.',
        fullContent: `
            <h3>Protecting Our Coastlines</h3>
            <p>Cambodia\'s beaches are treasures that deserve protection. Our monthly cleanup events bring together volunteers to remove plastic waste and debris threatening marine ecosystems.</p>
            
            <h3>The Challenge</h3>
            <p>Plastic pollution poses a serious threat to marine life, with millions of tons entering our oceans each year. Our cleanups make an immediate impact while raising awareness.</p>
            
            <h3>Join Us</h3>
            <p>We organize cleanups on the first Saturday of each month at various beach locations. Families welcome! We provide all equipment, refreshments, and transportation from Phnom Penh.</p>
        `
    },
    mekong: {
        title: 'Mekong River Clean-Up',
        category: 'Clean-Up',
        image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800',
        stats: {
            waste: '12 tons removed',
            volunteers: '250 participants',
            barriers: '8 floating barriers',
            improvement: '23% cleaner water'
        },
        description: 'Removing plastic waste and debris from the Mekong River to protect aquatic ecosystems and water quality.',
        fullContent: `
            <h3>Saving the Mekong</h3>
            <p>The Mekong River is the lifeblood of Southeast Asia, supporting millions of people and countless species. Our cleanup initiative tackles pollution at its source.</p>
            
            <h3>Our Strategy</h3>
            <p>We use floating barriers to intercept waste before it travels downstream, conduct regular cleanup dives, and work with riverside communities to prevent pollution.</p>
            
            <h3>Results</h3>
            <p>Water quality tests show measurable improvements in cleaned sections. Fish populations are recovering, and communities report cleaner water for daily use.</p>
        `
    },
    community: {
        title: 'Community Clean Days',
        category: 'Clean-Up',
        image: 'https://images.unsplash.com/photo-1622556498246-755f44ca76f3?w=800',
        stats: {
            waste: '15 tons collected',
            volunteers: '500 participants',
            communities: '25 neighborhoods',
            frequency: 'Monthly events'
        },
        description: 'Organizing monthly neighborhood cleanup events across Cambodia to promote cleaner, healthier communities.',
        fullContent: `
            <h3>Clean Communities, Healthy Lives</h3>
            <p>Our Community Clean Days bring neighbors together to beautify their surroundings while building community spirit and environmental awareness.</p>
            
            <h3>How It Works</h3>
            <p>Communities register for a cleanup event. We provide equipment, coordinate volunteers, and arrange proper waste disposal. The community decides which areas to prioritize.</p>
            
            <h3>Beyond Cleanup</h3>
            <p>These events are also opportunities for environmental education, teaching proper waste management and recycling practices that last long after the cleanup ends.</p>
        `
    },
    schools: {
        title: 'Green Schools Initiative',
        category: 'Awareness',
        image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800',
        stats: {
            schools: '50 schools',
            students: '10,000 students',
            teachers: '200 trained teachers',
            duration: '6-month program'
        },
        description: 'Educational programs teaching students about environmental protection, recycling, and sustainable living practices.',
        fullContent: `
            <h3>Educating Future Generations</h3>
            <p>The Green Schools Initiative equips students with knowledge and skills to become environmental stewards, creating lasting change for Cambodia\'s future.</p>
            
            <h3>Program Components</h3>
            <ul>
                <li>Interactive environmental science lessons</li>
                <li>School recycling programs</li>
                <li>Vegetable garden projects</li>
                <li>Field trips to nature sites</li>
                <li>Student-led environmental clubs</li>
            </ul>
            
            <h3>Success Stories</h3>
            <p>Participating schools have reduced waste by an average of 40% and many have established ongoing green initiatives led by students themselves.</p>
        `
    },
    plastic: {
        title: 'Zero Plastic Campaign',
        category: 'Awareness',
        image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800',
        stats: {
            businesses: '200 businesses',
            participants: '1,500 participants',
            bags_prevented: '500,000 bags',
            markets: '15 markets'
        },
        description: 'Raising awareness about plastic pollution and promoting reusable alternatives in markets and businesses.',
        fullContent: `
            <h3>Say No to Single-Use Plastic</h3>
            <p>Our Zero Plastic Campaign works with businesses and consumers to eliminate unnecessary plastic use, starting with single-use bags and containers.</p>
            
            <h3>Our Approach</h3>
            <p>We partner with markets, restaurants, and shops to provide reusable alternatives, educate customers, and create incentive programs for bringing your own containers.</p>
            
            <h3>Impact</h3>
            <p>Participating businesses report cost savings from reduced plastic purchases, while customers appreciate the environmental benefits and often receive small discounts.</p>
        `
    },
    climate: {
        title: 'Climate Action Workshops',
        category: 'Awareness',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800',
        stats: {
            workshops: '24 workshops',
            participants: '800 participants',
            communities: '12 provinces',
            topics: '8 core topics'
        },
        description: 'Community workshops on climate change, renewable energy, and sustainable agriculture practices.',
        fullContent: `
            <h3>Understanding Climate Action</h3>
            <p>Our workshops make climate science accessible and actionable, empowering communities to implement sustainable practices in their daily lives.</p>
            
            <h3>Workshop Topics</h3>
            <ul>
                <li>Climate change impacts in Cambodia</li>
                <li>Solar energy for homes and businesses</li>
                <li>Water conservation techniques</li>
                <li>Sustainable agriculture and composting</li>
                <li>Energy efficiency at home</li>
                <li>Waste reduction strategies</li>
            </ul>
            
            <h3>Practical Learning</h3>
            <p>Participants learn hands-on skills they can immediately apply, from building solar cookers to creating compost systems.</p>
        `
    }
};

// ===================================
// FILTER FUNCTIONALITY
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-filter');

            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Modal functionality
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalBody = document.getElementById('modalBody');

    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const project = projectData[projectId];

            if (project) {
                modalBody.innerHTML = `
                    <div class="project-modal-content">
                        <img src="${project.image}" alt="${project.title}" style="width: 100%; border-radius: 10px; margin-bottom: 1.5rem;">
                        <div style="display: inline-block; background-color: var(--primary-color); color: white; padding: 0.4rem 1rem; border-radius: 20px; font-size: 0.85rem; margin-bottom: 1rem;">${project.category}</div>
                        <h2 style="color: var(--primary-color); margin-bottom: 1rem;">${project.title}</h2>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 2rem; padding: 1.5rem; background-color: var(--bg-secondary); border-radius: 10px;">
                            ${Object.entries(project.stats).map(([key, value]) => `
                                <div style="text-align: center;">
                                    <div style="font-size: 1.3rem; font-weight: bold; color: var(--primary-color);">${value.split(' ')[0]}</div>
                                    <div style="font-size: 0.9rem; color: var(--text-light);">${value.split(' ').slice(1).join(' ')}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div style="color: var(--text-light); line-height: 1.8;">
                            ${project.fullContent}
                        </div>
                    </div>
                `;
                openModal('projectModal');
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            closeModal('projectModal');
        });
    }
});
