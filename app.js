document.addEventListener('DOMContentLoaded', () => {
    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Interactive Timeline Logic ---
    const timelineBtns = document.querySelectorAll('.timeline-btn');
    const timelinePhases = document.querySelectorAll('.timeline-phase');

    timelineBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and phases
            timelineBtns.forEach(b => b.classList.remove('active'));
            timelinePhases.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding phase
            const phaseId = `phase-${btn.getAttribute('data-phase')}`;
            document.getElementById(phaseId).classList.add('active');
        });
    });

    // --- Step Wizard Logic ---
    const wizardPanels = document.querySelectorAll('.wizard-panel');
    const stepIndicators = document.querySelectorAll('.wizard-step-indicator');
    const wizardLines = document.querySelectorAll('.wizard-line');
    
    // Next buttons
    document.querySelectorAll('.next-btn').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            if (index < wizardPanels.length - 1) {
                goToStep(index + 1);
            }
        });
    });

    // Previous buttons
    document.querySelectorAll('.prev-btn').forEach((btn, index) => {
        // Note: The first panel doesn't have a prev button, so index 0 here corresponds to panel 1
        btn.addEventListener('click', () => {
            goToStep(index); // Go back to the previous step
        });
    });

    function goToStep(targetIndex) {
        // Hide all panels
        wizardPanels.forEach(panel => panel.classList.remove('active'));
        
        // Show target panel
        wizardPanels[targetIndex].classList.add('active');

        // Update indicators and lines
        stepIndicators.forEach((indicator, idx) => {
            if (idx === targetIndex) {
                indicator.classList.add('active');
                indicator.classList.remove('completed');
            } else if (idx < targetIndex) {
                indicator.classList.remove('active');
                indicator.classList.add('completed');
                indicator.innerHTML = '✓'; // Checkmark
            } else {
                indicator.classList.remove('active');
                indicator.classList.remove('completed');
                indicator.innerHTML = idx + 1; // Reset number
            }
        });

        wizardLines.forEach((line, idx) => {
            if (idx < targetIndex) {
                line.classList.add('completed');
            } else {
                line.classList.remove('completed');
            }
        });
    }

    // --- Subtle Entrance Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation starting state to sections
    document.querySelectorAll('section:not(#hero)').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // --- Voter Verification Logic ---
    const verifyBtn = document.getElementById('verify-voter-btn');
    const voterIdInput = document.getElementById('voter-id-input');
    const partNoInput = document.getElementById('part-no-input');
    const resultDiv = document.getElementById('voter-result');

    if (verifyBtn) {
        verifyBtn.addEventListener('click', async () => {
            const voterId = voterIdInput.value.trim().toUpperCase();
            const partNo = partNoInput.value.trim();

            if (!voterId || !partNo) {
                resultDiv.style.display = 'block';
                resultDiv.style.backgroundColor = '#FEF2F2';
                resultDiv.style.border = '1px solid #F87171';
                resultDiv.style.color = '#B91C1C';
                resultDiv.innerHTML = `<p style="margin: 0;">Please enter both Voter ID and Part Number.</p>`;
                return;
            }

            try {
                verifyBtn.disabled = true;
                verifyBtn.textContent = 'Checking...';
                
                // Use embedded mock data instead of fetch to avoid local file CORS errors
                const data = [
                    { "voterId": "ABC1234567", "partNo": "159", "name": "Rajesh Kumar", "status": "Registered", "pollingStation": "Bhabanipur Govt High School, Room 1, Kolkata" },
                    { "voterId": "XYZ9876543", "partNo": "210", "name": "Priya Sharma", "status": "Registered", "pollingStation": "Nandigram Community Center, Sector 4" },
                    { "voterId": "LMN4567890", "partNo": "150", "name": "Amit Patel", "status": "Registered", "pollingStation": "Jadavpur Primary School, Block B" },
                    { "voterId": "DEF1122334", "partNo": "99", "name": "Sneha Gupta", "status": "Not Found", "pollingStation": "" }
                ];

                const voter = data.find(v => v.voterId === voterId && v.partNo === partNo);

                resultDiv.style.display = 'block';
                if (voter) {
                    if (voter.status === 'Registered') {
                        resultDiv.style.backgroundColor = '#F0FDF4';
                        resultDiv.style.border = '1px solid #4ADE80';
                        resultDiv.style.color = '#15803D';
                        let successHtml = `
                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                <span style="font-size: 1.25rem;">✅</span>
                                <strong style="font-size: 1.1rem;">Verified</strong>
                            </div>
                            <p style="margin: 0.25rem 0;"><strong>Name:</strong> ${voter.name}</p>
                            <p style="margin: 0.25rem 0;"><strong>Polling Station:</strong> ${voter.pollingStation}</p>
                        `;

                        // Automatically fetch and show candidates for this area
                        try {
                            const candData = [
                                { "partNo": "159", "constituency": "Bhabanipur", "candidates": [ { "name": "Mamata Banerjee", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Continued development and social welfare schemes." }, { "name": "Suvendu Adhikari", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Industrial growth and corruption-free governance." }, { "name": "Adv. Srijeeb Biswas", "party": "Communist Party of India (Marxist) (CPI(M))", "symbol": "Hammer, Sickle and Star", "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/CPI-M-flag.svg", "promise": "Labor rights and educational reforms." } ] },
                                { "partNo": "210", "constituency": "Nandigram", "candidates": [ { "name": "Suvendu Adhikari", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Farmer welfare and local industry boost." }, { "name": "Pabitra Kar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Continuation of state welfare projects." }, { "name": "Santi Gopal Giri", "party": "Communist Party of India (CPI)", "symbol": "Ears of Corn and Sickle", "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/CPI-M-flag.svg", "promise": "Agricultural reforms and rural development." } ] },
                                { "partNo": "150", "constituency": "Jadavpur", "candidates": [ { "name": "Debabrata Majumdar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Urban infrastructure and youth employment." }, { "name": "Sarbari Mukherjee", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Clean city initiatives and security." }, { "name": "Bikash Ranjan Bhattacharya", "party": "Communist Party of India (Marxist) (CPI(M))", "symbol": "Hammer, Sickle and Star", "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/CPI-M-flag.svg", "promise": "Focus on education and public health." } ] },
                                { "partNo": "158", "constituency": "Kolkata Port", "candidates": [ { "name": "Firhad Hakim", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Urban development and minority welfare." }, { "name": "Awadh Kishore Gupta", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Security and business development." } ] },
                                { "partNo": "26", "constituency": "Siliguri", "candidates": [ { "name": "Omprakash Mishra", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "North Bengal development." }, { "name": "Shankar Ghosh", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Infrastructure and tea garden worker welfare." } ] },
                                { "partNo": "277", "constituency": "Asansol South", "candidates": [ { "name": "Sayani Ghosh", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Youth empowerment and local industry." }, { "name": "Agnimitra Paul", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Coal belt development and women safety." } ] },
                                { "partNo": "276", "constituency": "Durgapur West", "candidates": [ { "name": "Lakshman Chandra Ghorui", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Industrial revival." }, { "name": "Pradip Mazumdar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Agriculture and rural-urban integration." } ] },
                                { "partNo": "227", "constituency": "Kharagpur Sadar", "candidates": [ { "name": "Hiran Chatterjee", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Railway town development." }, { "name": "Pradip Sarkar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Local employment and infrastructure." } ] },
                                { "partNo": "83", "constituency": "Krishnanagar North", "candidates": [ { "name": "Mukul Roy", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Stronger state-center relations." }, { "name": "Koushani Mukherjee", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Women empowerment and art." } ] },
                                { "partNo": "260", "constituency": "Bardhaman Dakshin", "candidates": [ { "name": "Khokan Das", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Rice mill industry support." }, { "name": "Sandip Nandi", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Agricultural reforms." } ] }
                            ];
                            const partData = candData.find(p => p.partNo === partNo);

                            if (partData && partData.candidates && partData.candidates.length > 0) {
                                successHtml += `<hr style="border: 0; border-top: 1px solid #86EFAC; margin: 1rem 0;">`;
                                successHtml += `<p style="margin-bottom: 0.5rem; color: #166534;"><strong>Candidates in your constituency (${partData.constituency}):</strong></p>`;
                                successHtml += `<div style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.5rem;">`;
                                partData.candidates.forEach(c => {
                                    successHtml += `
                                        <div style="display: flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.5); padding: 0.5rem; border-radius: 6px;">
                                            <div style="background: white; padding: 0.1rem; border-radius: 50%; box-shadow: 0 1px 3px rgba(0,0,0,0.1); width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0;">
                                                <img src="${c.logo}" alt="${c.symbol}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
                                            </div>
                                            <div style="font-size: 0.9rem; line-height: 1.2;">
                                                <strong>${c.name}</strong> <span style="font-size: 0.8rem; color: #15803D;">(${c.party.split('(')[1] ? c.party.split('(')[1].replace(')','') : c.party})</span>
                                            </div>
                                        </div>
                                    `;
                                });
                                successHtml += `</div>`;
                            }
                        } catch(e) {
                            console.error("Could not load local candidates info", e);
                        }

                        resultDiv.innerHTML = successHtml;
                    } else {
                        resultDiv.style.backgroundColor = '#FEF2F2';
                        resultDiv.style.border = '1px solid #F87171';
                        resultDiv.style.color = '#B91C1C';
                        resultDiv.innerHTML = `
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <span style="font-size: 1.25rem;">❌</span>
                                <strong>Record not found.</strong>
                            </div>
                        `;
                    }
                } else {
                    resultDiv.style.backgroundColor = '#FEF2F2';
                    resultDiv.style.border = '1px solid #F87171';
                    resultDiv.style.color = '#B91C1C';
                    resultDiv.innerHTML = `
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="font-size: 1.25rem;">❌</span>
                            <strong>Record not found for given details.</strong>
                        </div>
                    `;
                }

            } catch (error) {
                console.error("Error fetching voter data:", error);
                resultDiv.style.display = 'block';
                resultDiv.style.backgroundColor = '#FEF2F2';
                resultDiv.style.border = '1px solid #F87171';
                resultDiv.style.color = '#B91C1C';
                resultDiv.innerHTML = `<p style="margin: 0;">Service unavailable. Please try again later.</p>`;
            } finally {
                verifyBtn.disabled = false;
                verifyBtn.textContent = document.getElementById('lang-selector').value === 'en' ? 'Verify Status' : (document.getElementById('lang-selector').value === 'hi' ? 'स्थिति सत्यापित करें' : 'স্ট্যাটাস যাচাই করুন');
            }
        });
    }

    // --- Candidate Lookup Logic ---
    const searchCandidateBtn = document.getElementById('search-candidate-btn');
    const candidateConstSelect = document.getElementById('candidate-constituency-select');
    const candidateResultDiv = document.getElementById('candidate-result');

    if (searchCandidateBtn) {
        searchCandidateBtn.addEventListener('click', async () => {
            const partNo = candidateConstSelect.value;

            if (!partNo) {
                candidateResultDiv.style.display = 'block';
                candidateResultDiv.style.backgroundColor = '#FEF2F2';
                candidateResultDiv.style.border = '1px solid #F87171';
                candidateResultDiv.style.color = '#B91C1C';
                candidateResultDiv.style.padding = '1rem';
                candidateResultDiv.innerHTML = `<p style="margin: 0;">Please select a Constituency.</p>`;
                return;
            }

            try {
                searchCandidateBtn.disabled = true;
                searchCandidateBtn.textContent = 'Searching...';
                
                const data = [
                                { "partNo": "159", "constituency": "Bhabanipur", "candidates": [ { "name": "Mamata Banerjee", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Continued development and social welfare schemes." }, { "name": "Suvendu Adhikari", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Industrial growth and corruption-free governance." }, { "name": "Adv. Srijeeb Biswas", "party": "Communist Party of India (Marxist) (CPI(M))", "symbol": "Hammer, Sickle and Star", "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/CPI-M-flag.svg", "promise": "Labor rights and educational reforms." } ] },
                                { "partNo": "210", "constituency": "Nandigram", "candidates": [ { "name": "Suvendu Adhikari", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Farmer welfare and local industry boost." }, { "name": "Pabitra Kar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Continuation of state welfare projects." }, { "name": "Santi Gopal Giri", "party": "Communist Party of India (CPI)", "symbol": "Ears of Corn and Sickle", "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/CPI-M-flag.svg", "promise": "Agricultural reforms and rural development." } ] },
                                { "partNo": "150", "constituency": "Jadavpur", "candidates": [ { "name": "Debabrata Majumdar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Urban infrastructure and youth employment." }, { "name": "Sarbari Mukherjee", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Clean city initiatives and security." }, { "name": "Bikash Ranjan Bhattacharya", "party": "Communist Party of India (Marxist) (CPI(M))", "symbol": "Hammer, Sickle and Star", "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/CPI-M-flag.svg", "promise": "Focus on education and public health." } ] },
                                { "partNo": "158", "constituency": "Kolkata Port", "candidates": [ { "name": "Firhad Hakim", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Urban development and minority welfare." }, { "name": "Awadh Kishore Gupta", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Security and business development." } ] },
                                { "partNo": "26", "constituency": "Siliguri", "candidates": [ { "name": "Omprakash Mishra", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "North Bengal development." }, { "name": "Shankar Ghosh", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Infrastructure and tea garden worker welfare." } ] },
                                { "partNo": "277", "constituency": "Asansol South", "candidates": [ { "name": "Sayani Ghosh", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Youth empowerment and local industry." }, { "name": "Agnimitra Paul", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Coal belt development and women safety." } ] },
                                { "partNo": "276", "constituency": "Durgapur West", "candidates": [ { "name": "Lakshman Chandra Ghorui", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Industrial revival." }, { "name": "Pradip Mazumdar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Agriculture and rural-urban integration." } ] },
                                { "partNo": "227", "constituency": "Kharagpur Sadar", "candidates": [ { "name": "Hiran Chatterjee", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Railway town development." }, { "name": "Pradip Sarkar", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Local employment and infrastructure." } ] },
                                { "partNo": "83", "constituency": "Krishnanagar North", "candidates": [ { "name": "Mukul Roy", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Stronger state-center relations." }, { "name": "Koushani Mukherjee", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Women empowerment and art." } ] },
                                { "partNo": "260", "constituency": "Bardhaman Dakshin", "candidates": [ { "name": "Khokan Das", "party": "All India Trinamool Congress (TMC)", "symbol": "Flowers and Grass", "logo": "https://upload.wikimedia.org/wikipedia/commons/c/c0/All_India_Trinamool_Congress_symbol.svg", "promise": "Rice mill industry support." }, { "name": "Sandip Nandi", "party": "Bharatiya Janata Party (BJP)", "symbol": "Lotus", "logo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bharatiya_Janata_Party_logo.svg", "promise": "Agricultural reforms." } ] }
                ];

                const partData = data.find(p => p.partNo === partNo);

                candidateResultDiv.style.display = 'block';
                candidateResultDiv.style.padding = '1rem';
                candidateResultDiv.style.borderRadius = '8px';
                candidateResultDiv.style.backgroundColor = 'rgba(255,255,255,0.05)';
                candidateResultDiv.style.border = '1px solid var(--glass-border)';
                candidateResultDiv.style.color = 'var(--text-primary)';

                if (partData && partData.candidates && partData.candidates.length > 0) {
                    let html = `<h5 style="margin-bottom: 1rem; color: var(--primary-color);">Candidates for ${partData.constituency}</h5>`;
                    html += `<div style="display: flex; flex-direction: column; gap: 1rem;">`;
                    partData.candidates.forEach(c => {
                        html += `
                            <div style="background: rgba(0,0,0,0.1); padding: 1rem; border-radius: 8px;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                    <strong style="font-size: 1.1rem;">${c.name}</strong>
                                    <div style="background: white; padding: 0.2rem; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.1); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                                        <img src="${c.logo}" alt="${c.symbol}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
                                    </div>
                                </div>
                                <p style="margin: 0; font-size: 0.9rem; color: var(--text-secondary);"><strong>Party:</strong> ${c.party}</p>
                                <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem;"><em>"${c.promise}"</em></p>
                            </div>
                        `;
                    });
                    html += `</div>`;
                    candidateResultDiv.innerHTML = html;
                } else {
                    candidateResultDiv.innerHTML = `<p style="margin: 0;">No candidates found for Part No ${partNo}.</p>`;
                }

            } catch (error) {
                console.error("Error fetching candidates data:", error);
                candidateResultDiv.style.display = 'block';
                candidateResultDiv.style.padding = '1rem';
                candidateResultDiv.innerHTML = `<p style="margin: 0; color: #B91C1C;">Service unavailable. Please try again later.</p>`;
            } finally {
                searchCandidateBtn.disabled = false;
                searchCandidateBtn.textContent = document.getElementById('lang-selector').value === 'en' ? 'Search' : (document.getElementById('lang-selector').value === 'hi' ? 'खोजें' : 'অনুসন্ধান করুন');
            }
        });
    }

    // --- Translation Logic ---
    const translations = {
        en: {
            nav_overview: "Overview",
            nav_timeline: "Timeline",
            nav_steps: "Your Steps",
            hero_title: "Your Voice. Your Vote. Our Future.",
            hero_desc: "Navigate the election process with ease. Understand timelines, prepare your documents, and cast your vote confidently with our interactive assistant.",
            btn_start: "Get Started",
            btn_timeline: "View Timeline",
            hero_badge: "Election Guide 2026",
            timeline_h2: "The Election Timeline",
            timeline_p: "A comprehensive overview of how an election unfolds from start to finish.",
            btn_prep: "Preparation",
            btn_camp: "Campaigns",
            btn_vote: "Voting",
            btn_res: "Results",
            p1_h3: "Preparation & Registration",
            p1_date: "Months before Election Day",
            p1_desc: "This is the critical foundational phase. Electoral rolls are updated, election dates are announced by the electoral commission, and eligible citizens must ensure they are registered to vote.",
            p1_li1: "Voter registration drives",
            p1_li2: "Announcement of election schedule",
            p1_li3: "Filing of nominations by candidates",
            p2_h3: "Campaigning Period",
            p2_date: "Weeks leading up to the election",
            p2_desc: "Candidates and political parties actively campaign to share their platforms, debate issues, and win voter support. This period usually has strict spending and behavioral guidelines.",
            p2_li1: "Public rallies and debates",
            p2_li2: "Release of party manifestos",
            p2_li3: "Campaigning stops 48 hours before voting",
            p3_h3: "Voting Days",
            p3_date: "Election Day(s)",
            p3_desc: "Registered voters go to polling stations to cast their ballots. Many regions also offer early voting or mail-in voting for accessibility.",
            p3_li1: "Polling booths open at designated times",
            p3_li2: "Identity verification of voters",
            p3_li3: "Secret ballot voting process",
            p4_h3: "Results & Transition",
            p4_date: "Post-Election",
            p4_desc: "Votes are counted under strict supervision. Results are officially declared, leading to the formation of the new government or the swearing-in of elected officials.",
            p4_li1: "Secure counting of ballots",
            p4_li2: "Official declaration of winners",
            p4_li3: "Transition of power",
            steps_h2: "Your Step-by-Step Guide",
            steps_p: "Follow these steps to ensure your voice is heard.",
            s1_h3: "Step 1: Check Eligibility & Register",
            s1_p: "Before you can vote, you must ensure you meet the basic requirements and are officially registered in the electoral roll.",
            s1_cb1: "Meet the minimum age requirement (usually 18)",
            s1_cb2: "Have valid citizenship",
            s1_cb3: "Submit voter registration application before the deadline",
            btn_next: "Next Step &rarr;",
            voter_verify_title: "Check Electoral Roll Status",
            voter_verify_desc: "Enter your Voter ID and Part Number to check if you are on the electoral roll.",
            btn_verify: "Verify Status",
            official_portal_desc: "To verify your actual real-world status using live government data, please visit the official Election Commission portal:",
            btn_official_portal: "Open Official ECI Portal ↗",
            candidate_lookup_title: "Find Your Candidates",
            candidate_lookup_desc: "Select your Constituency to see who is standing in your area.",
            opt_select_const: "-- Select Constituency --",
            btn_search_candidate: "Search",
            s2_h3: "Step 2: Know Your Candidates",
            s2_p: "An informed voter is a powerful voter. Take time to research who is running and what they stand for.",
            s2_h4_1: "Read Manifestos",
            s2_p_1: "Look at the official platforms and promises of the candidates and parties.",
            s2_h4_2: "Watch Debates",
            s2_p_2: "Observe how candidates respond to critical questions and interact with opponents.",
            btn_back: "&larr; Back",
            s3_h3: "Step 3: Prepare for Election Day",
            s3_p: "Don't wait until the last minute. Plan your voting day to ensure a smooth experience.",
            s3_li1: "<strong>Find your polling place:</strong> Check your official election authority website for your assigned location.",
            s3_li2: "<strong>Check the hours:</strong> Know exactly when the polls open and close.",
            s3_li3: "<strong>Gather ID:</strong> Prepare any required identification documents in advance.",
            s3_li4: "<strong>Plan your trip:</strong> Figure out how you will get to the polling station.",
            s4_h3: "Step 4: Cast Your Vote",
            s4_p: "You're ready! Go to your polling place and make your choice.",
            s4_succ: "Once you've marked your ballot and submitted it, you have successfully participated in the democratic process!",
            btn_finish: "Finish"
        },
        hi: {
            nav_overview: "अवलोकन",
            nav_timeline: "समयरेखा",
            nav_steps: "आपके कदम",
            hero_title: "आपकी आवाज़। आपका वोट। हमारा भविष्य।",
            hero_desc: "चुनाव प्रक्रिया को आसानी से नेविगेट करें। हमारी इंटरैक्टिव सहायक के साथ समयरेखा समझें, अपने दस्तावेज़ तैयार करें और आत्मविश्वास के साथ अपना वोट दें।",
            btn_start: "शुरू करें",
            btn_timeline: "समयरेखा देखें",
            hero_badge: "चुनाव गाइड 2026",
            timeline_h2: "चुनाव समयरेखा",
            timeline_p: "शुरू से अंत तक चुनाव कैसे होता है, इसका एक व्यापक अवलोकन।",
            btn_prep: "तैयारी",
            btn_camp: "अभियान",
            btn_vote: "मतदान",
            btn_res: "परिणाम",
            p1_h3: "तैयारी और पंजीकरण",
            p1_date: "चुनाव के दिन से महीनों पहले",
            p1_desc: "यह महत्वपूर्ण प्रारंभिक चरण है। मतदाता सूची अपडेट की जाती है, चुनाव आयोग द्वारा चुनाव की तारीखों की घोषणा की जाती है, और योग्य नागरिकों को यह सुनिश्चित करना चाहिए कि वे वोट देने के लिए पंजीकृत हैं।",
            p1_li1: "मतदाता पंजीकरण अभियान",
            p1_li2: "चुनाव कार्यक्रम की घोषणा",
            p1_li3: "उम्मीदवारों द्वारा नामांकन दाखिल करना",
            p2_h3: "प्रचार अवधि",
            p2_date: "चुनाव से पहले के सप्ताह",
            p2_desc: "उम्मीदवार और राजनीतिक दल सक्रिय रूप से अपने मंचों को साझा करने, मुद्दों पर बहस करने और मतदाताओं का समर्थन हासिल करने के लिए प्रचार करते हैं।",
            p2_li1: "सार्वजनिक रैलियां और बहस",
            p2_li2: "पार्टी घोषणापत्र जारी करना",
            p2_li3: "मतदान से 48 घंटे पहले प्रचार बंद",
            p3_h3: "मतदान के दिन",
            p3_date: "चुनाव का दिन",
            p3_desc: "पंजीकृत मतदाता मतदान केंद्रों पर अपना वोट डालने जाते हैं।",
            p3_li1: "निर्धारित समय पर मतदान केंद्र खुलते हैं",
            p3_li2: "मतदाताओं की पहचान सत्यापन",
            p3_li3: "गुप्त मतदान प्रक्रिया",
            p4_h3: "परिणाम और संक्रमण",
            p4_date: "चुनाव के बाद",
            p4_desc: "सख्त निगरानी में वोटों की गिनती की जाती है। परिणाम आधिकारिक रूप से घोषित किए जाते हैं, जिससे नई सरकार का गठन होता है।",
            p4_li1: "मतपत्रों की सुरक्षित गिनती",
            p4_li2: "विजेताओं की आधिकारिक घोषणा",
            p4_li3: "सत्ता का हस्तांतरण",
            steps_h2: "आपकी चरण-दर-चरण मार्गदर्शिका",
            steps_p: "अपनी आवाज़ सुनिश्चित करने के लिए इन चरणों का पालन करें।",
            s1_h3: "चरण 1: पात्रता जांचें और पंजीकरण करें",
            s1_p: "मतदान करने से पहले, आपको बुनियादी आवश्यकताओं को पूरा करना होगा।",
            s1_cb1: "न्यूनतम आयु की आवश्यकता को पूरा करें (आमतौर पर 18)",
            s1_cb2: "वैध नागरिकता है",
            s1_cb3: "समय सीमा से पहले मतदाता पंजीकरण आवेदन जमा करें",
            btn_next: "अगला कदम &rarr;",
            voter_verify_title: "मतदाता सूची की स्थिति जांचें",
            voter_verify_desc: "यह जांचने के लिए अपना मतदाता पहचान पत्र और भाग संख्या दर्ज करें कि आप मतदाता सूची में हैं या नहीं।",
            btn_verify: "स्थिति सत्यापित करें",
            official_portal_desc: "लाइव सरकारी डेटा का उपयोग करके अपनी वास्तविक स्थिति को सत्यापित करने के लिए, कृपया आधिकारिक चुनाव आयोग के पोर्टल पर जाएं:",
            btn_official_portal: "आधिकारिक ECI पोर्टल खोलें ↗",
            candidate_lookup_title: "अपने उम्मीदवारों को खोजें",
            candidate_lookup_desc: "यह देखने के लिए अपना निर्वाचन क्षेत्र चुनें कि आपके क्षेत्र में कौन खड़ा है।",
            opt_select_const: "-- निर्वाचन क्षेत्र चुनें --",
            btn_search_candidate: "खोजें",
            s2_h3: "चरण 2: अपने उम्मीदवारों को जानें",
            s2_p: "एक जागरूक मतदाता एक शक्तिशाली मतदाता होता है।",
            s2_h4_1: "घोषणापत्र पढ़ें",
            s2_p_1: "उम्मीदवारों और पार्टियों के आधिकारिक मंच और वादों को देखें।",
            s2_h4_2: "बहस देखें",
            s2_p_2: "देखें कि उम्मीदवार कैसे प्रतिक्रिया देते हैं।",
            btn_back: "&larr; पीछे",
            s3_h3: "चरण 3: चुनाव के दिन की तैयारी करें",
            s3_p: "अंतिम मिनट तक प्रतीक्षा न करें। एक सुचारू अनुभव के लिए मतदान के दिन की योजना बनाएं।",
            s3_li1: "<strong>अपना मतदान केंद्र खोजें:</strong> अपने निर्दिष्ट स्थान के लिए आधिकारिक वेबसाइट देखें।",
            s3_li2: "<strong>समय की जांच करें:</strong> ठीक से जानें कि पोल कब खुलते और बंद होते हैं।",
            s3_li3: "<strong>आईडी इकट्ठा करें:</strong> कोई भी आवश्यक पहचान दस्तावेज पहले से तैयार करें।",
            s3_li4: "<strong>अपनी यात्रा की योजना बनाएं:</strong> पता करें कि आप मतदान केंद्र तक कैसे पहुंचेंगे।",
            s4_h3: "चरण 4: अपना वोट डालें",
            s4_p: "आप तैयार हैं! अपने मतदान केंद्र पर जाएं और अपनी पसंद बनाएं।",
            s4_succ: "एक बार जब आप अपना मतपत्र चिह्नित कर लेते हैं और जमा कर देते हैं, तो आपने लोकतांत्रिक प्रक्रिया में सफलतापूर्वक भाग लिया है!",
            btn_finish: "समाप्त करें"
        },
        bn: {
            nav_overview: "ওভারভিউ",
            nav_timeline: "টাইমলাইন",
            nav_steps: "আপনার পদক্ষেপ",
            hero_title: "আপনার ভয়েস। আপনার ভোট। আমাদের ভবিষ্যৎ।",
            hero_desc: "সহজেই নির্বাচন প্রক্রিয়া নেভিগেট করুন। আমাদের ইন্টারেক্টিভ সহকারীর সাথে টাইমলাইন বুঝুন, আপনার নথি প্রস্তুত করুন এবং আত্মবিশ্বাসের সাথে ভোট দিন।",
            btn_start: "শুরু করুন",
            btn_timeline: "টাইমলাইন দেখুন",
            hero_badge: "নির্বাচন গাইড ২০২৬",
            timeline_h2: "নির্বাচন টাইমলাইন",
            timeline_p: "শুরু থেকে শেষ পর্যন্ত একটি নির্বাচন কীভাবে হয় তার একটি বিস্তৃত ওভারভিউ।",
            btn_prep: "প্রস্তুতি",
            btn_camp: "প্রচারণা",
            btn_vote: "ভোটদান",
            btn_res: "ফলাফল",
            p1_h3: "প্রস্তুতি ও নিবন্ধন",
            p1_date: "নির্বাচনের দিনের কয়েকমাস আগে",
            p1_desc: "এটি গুরুত্বপূর্ণ ভিত্তি পর্যায়। ভোটার তালিকা আপডেট করা হয়, নির্বাচনের তারিখ ঘোষণা করা হয়।",
            p1_li1: "ভোটার নিবন্ধন ড্রাইভ",
            p1_li2: "নির্বাচনের তফসিল ঘোষণা",
            p1_li3: "প্রার্থীদের মনোনয়ন জমা",
            p2_h3: "প্রচারণা সময়কাল",
            p2_date: "নির্বাচনের আগের সপ্তাহগুলো",
            p2_desc: "প্রার্থী এবং রাজনৈতিক দলগুলো সক্রিয়ভাবে তাদের প্ল্যাটফর্মগুলো শেয়ার করতে, বিতর্ক করতে এবং ভোটারদের সমর্থন জিততে প্রচার করে।",
            p2_li1: "জনসভা এবং বিতর্ক",
            p2_li2: "দলীয় ইশতেহার প্রকাশ",
            p2_li3: "ভোটের ৪৮ ঘণ্টা আগে প্রচার বন্ধ",
            p3_h3: "ভোটদানের দিন",
            p3_date: "নির্বাচনের দিন",
            p3_desc: "নিবন্ধিত ভোটাররা তাদের ভোট দেওয়ার জন্য ভোট কেন্দ্রে যান।",
            p3_li1: "নির্ধারিত সময়ে ভোট কেন্দ্র খোলে",
            p3_li2: "ভোটারদের পরিচয় যাচাইকরণ",
            p3_li3: "গোপন ব্যালট ভোটিং প্রক্রিয়া",
            p4_h3: "ফলাফল এবং রূপান্তর",
            p4_date: "নির্বাচন পরবর্তী",
            p4_desc: "কঠোর তত্ত্বাবধানে ভোট গণনা করা হয়। ফলাফল আনুষ্ঠানিকভাবে ঘোষণা করা হয়, যা নতুন সরকার গঠনের দিকে পরিচালিত করে।",
            p4_li1: "ব্যালটগুলির নিরাপদ গণনা",
            p4_li2: "বিজয়ীদের আনুষ্ঠানিক ঘোষণা",
            p4_li3: "ক্ষমতা হস্তান্তর",
            steps_h2: "আপনার ধাপে ধাপে গাইড",
            steps_p: "আপনার ভয়েস শোনা নিশ্চিত করতে এই পদক্ষেপগুলি অনুসরণ করুন।",
            s1_h3: "ধাপ ১: যোগ্যতা যাচাই করুন এবং নিবন্ধন করুন",
            s1_p: "ভোট দেওয়ার আগে, আপনাকে নিশ্চিত করতে হবে যে আপনি প্রাথমিক প্রয়োজনীয়তাগুলো পূরণ করেছেন এবং আনুষ্ঠানিকভাবে ভোটার তালিকায় নিবন্ধিত হয়েছেন।",
            s1_cb1: "ন্যূনতম বয়সের প্রয়োজনীয়তা পূরণ করুন (সাধারণত ১৮)",
            s1_cb2: "বৈধ নাগরিকত্ব আছে",
            s1_cb3: "সময়সীমার আগে ভোটার নিবন্ধন আবেদন জমা দিন",
            btn_next: "পরবর্তী ধাপ &rarr;",
            voter_verify_title: "ভোটার তালিকার স্ট্যাটাস চেক করুন",
            voter_verify_desc: "আপনি ভোটার তালিকায় আছেন কিনা তা পরীক্ষা করতে আপনার ভোটার আইডি এবং পার্ট নম্বর লিখুন।",
            btn_verify: "স্ট্যাটাস যাচাই করুন",
            official_portal_desc: "লাইভ সরকারি ডেটা ব্যবহার করে আপনার আসল স্ট্যাটাস যাচাই করতে, অনুগ্রহ করে অফিসিয়াল নির্বাচন কমিশনের পোর্টালে যান:",
            btn_official_portal: "অফিসিয়াল ECI পোর্টাল খুলুন ↗",
            candidate_lookup_title: "আপনার প্রার্থীদের খুঁজুন",
            candidate_lookup_desc: "আপনার এলাকায় কে দাঁড়িয়েছে তা দেখতে আপনার নির্বাচনী এলাকা নির্বাচন করুন।",
            opt_select_const: "-- নির্বাচনী এলাকা নির্বাচন করুন --",
            btn_search_candidate: "অনুসন্ধান করুন",
            s2_h3: "ধাপ ২: আপনার প্রার্থীদের জানুন",
            s2_p: "একজন সচেতন ভোটার একজন শক্তিশালী ভোটার। কে প্রতিদ্বন্দ্বিতা করছে এবং তারা কীসের পক্ষে দাঁড়াচ্ছে তা নিয়ে গবেষণা করার সময় নিন।",
            s2_h4_1: "ইশতেহার পড়ুন",
            s2_p_1: "প্রার্থী এবং দলের আনুষ্ঠানিক প্ল্যাটফর্ম এবং প্রতিশ্রুতিগুলো দেখুন।",
            s2_h4_2: "বিতর্ক দেখুন",
            s2_p_2: "প্রার্থীরা কীভাবে সমালোচনামূলক প্রশ্নের উত্তর দেয় তা পর্যবেক্ষণ করুন।",
            btn_back: "&larr; পিছনে",
            s3_h3: "ধাপ ৩: নির্বাচনের দিনের জন্য প্রস্তুতি নিন",
            s3_p: "শেষ মুহূর্ত পর্যন্ত অপেক্ষা করবেন প্রতিক্ষা করবেন না। একটি মসৃণ অভিজ্ঞতার জন্য আপনার ভোটদানের দিনের পরিকল্পনা করুন।",
            s3_li1: "<strong>আপনার ভোট কেন্দ্র খুঁজুন:</strong> আপনার নির্ধারিত অবস্থানের জন্য আপনার অফিসিয়াল নির্বাচনী কর্তৃপক্ষের ওয়েবসাইট চেক করুন।",
            s3_li2: "<strong>সময় চেক করুন:</strong> ভোট কেন্দ্র কখন খোলে এবং বন্ধ হয় তা জানুন।",
            s3_li3: "<strong>আইডি সংগ্রহ করুন:</strong> আগে থেকে প্রয়োজনীয় শনাক্তকরণ নথি প্রস্তুত করুন।",
            s3_li4: "<strong>আপনার ভ্রমণের পরিকল্পনা করুন:</strong> ভোটকেন্দ্রে কীভাবে যাবেন তা বের করুন।",
            s4_h3: "ধাপ ৪: আপনার ভোট দিন",
            s4_p: "আপনি প্রস্তুত! আপনার ভোট কেন্দ্রে যান এবং আপনার পছন্দ করুন।",
            s4_succ: "একবার আপনি আপনার ব্যালট চিহ্নিত করে জমা দিলে, আপনি সফলভাবে গণতান্ত্রিক প্রক্রিয়ায় অংশগ্রহণ করেছেন!",
            btn_finish: "শেষ করুন"
        }
    };

    const langSelector = document.getElementById('lang-selector');
    if (langSelector) {
        langSelector.addEventListener('change', (e) => {
            const lang = e.target.value;
            const dict = translations[lang];
            if (!dict) return;

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) {
                    el.innerHTML = dict[key];
                }
            });
        });
    }

    // ========== NEW FEATURES ==========

    // --- Close modals when clicking outside ---
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // --- Eligibility Checker ---
    window.checkEligibility = function() {
        const ageCheck = document.getElementById('age-check').checked;
        const citizenCheck = document.getElementById('citizen-check').checked;
        const residentCheck = document.getElementById('resident-check').checked;
        const crimeCheck = document.getElementById('crime-check').checked;
        const resultDiv = document.getElementById('eligibility-result');

        resultDiv.style.display = 'block';

        if (ageCheck && citizenCheck && residentCheck && crimeCheck) {
            resultDiv.style.backgroundColor = '#F0FDF4';
            resultDiv.style.border = '1px solid #4ADE80';
            resultDiv.style.color = '#15803D';
            resultDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <span style="font-size: 1.5rem;">✅</span>
                    <strong style="font-size: 1.1rem;">Congratulations!</strong>
                </div>
                <p style="margin: 0.5rem 0;">You are eligible to vote! Make sure you are registered in the electoral roll.</p>
            `;
        } else {
            const missing = [];
            if (!ageCheck) missing.push('Age requirement');
            if (!citizenCheck) missing.push('Citizenship');
            if (!residentCheck) missing.push('Residency');
            if (!crimeCheck) missing.push('No criminal conviction');

            resultDiv.style.backgroundColor = '#FEF2F2';
            resultDiv.style.border = '1px solid #F87171';
            resultDiv.style.color = '#B91C1C';
            resultDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <span style="font-size: 1.5rem;">❌</span>
                    <strong>Not Eligible</strong>
                </div>
                <p style="margin: 0.5rem 0;">Missing requirements: ${missing.join(', ')}</p>
            `;
        }
    };

    // --- Polling Booth Locator ---
    window.findPollingBooth = function() {
        const voterId = document.getElementById('booth-voter-id').value.trim().toUpperCase();
        const partNo = document.getElementById('booth-part-no').value.trim();
        const resultDiv = document.getElementById('booth-result');

        if (!voterId || !partNo) {
            resultDiv.style.display = 'block';
            resultDiv.style.backgroundColor = '#FEF2F2';
            resultDiv.style.color = '#B91C1C';
            resultDiv.innerHTML = '<p>Please enter both Voter ID and Part Number.</p>';
            return;
        }

        // Mock polling booth data
        const boothData = {
            'ABC1234567-159': {
                booth: 'Govt High School, Room 1',
                location: 'Bhabanipur, Kolkata',
                address: '123 School Street, Kolkata - 700045',
                hours: '7:00 AM - 6:00 PM',
                distance: '0.5 km',
                lat: '22.5144',
                lng: '88.3630'
            },
            'XYZ9876543-210': {
                booth: 'Community Center, Sector 4',
                location: 'Nandigram, West Bengal',
                address: 'Sector 4, Nandigram - 721628',
                hours: '7:00 AM - 6:00 PM',
                distance: '1.2 km',
                lat: '22.0206',
                lng: '88.0918'
            },
            'LMN4567890-150': {
                booth: 'Primary School, Block B',
                location: 'Jadavpur, Kolkata',
                address: '456 School Lane, Jadavpur - 700032',
                hours: '7:00 AM - 6:00 PM',
                distance: '0.8 km',
                lat: '22.4976',
                lng: '88.3870'
            }
        };

        const key = `${voterId}-${partNo}`;
        const booth = boothData[key];

        resultDiv.style.display = 'block';

        if (booth) {
            resultDiv.style.backgroundColor = '#F0FDF4';
            resultDiv.style.color = '#15803D';
            resultDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                    <span style="font-size: 1.25rem;">📍</span>
                    <strong>Your Polling Booth</strong>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 1rem; border-radius: 8px;">
                    <p style="margin: 0.5rem 0;"><strong>Booth:</strong> ${booth.booth}</p>
                    <p style="margin: 0.5rem 0;"><strong>Location:</strong> ${booth.location}</p>
                    <p style="margin: 0.5rem 0;"><strong>Address:</strong> ${booth.address}</p>
                    <p style="margin: 0.5rem 0;"><strong>Hours:</strong> ${booth.hours}</p>
                    <p style="margin: 0.5rem 0;"><strong>Distance:</strong> ${booth.distance}</p>
                    <p style="margin: 0.75rem 0 0 0; font-size: 0.9rem; color: #15803D;">
                        📱 Coordinates: ${booth.lat}, ${booth.lng} (Open in Maps)
                    </p>
                </div>
            `;
        } else {
            resultDiv.style.backgroundColor = '#FEF2F2';
            resultDiv.style.color = '#B91C1C';
            resultDiv.innerHTML = '<p>No booth found for these credentials. Visit the official ECI portal for accurate information.</p>';
        }
    };

    // --- Election Reminders ---
    window.setReminder = function() {
        const email = document.getElementById('reminder-email').value.trim();
        const hasReminders = document.getElementById('registration-reminder').checked ||
                           document.getElementById('campaign-reminder').checked ||
                           document.getElementById('voting-reminder').checked ||
                           document.getElementById('results-reminder').checked;

        const resultDiv = document.getElementById('reminder-result');
        resultDiv.style.display = 'block';

        if (!email || !email.includes('@')) {
            resultDiv.style.backgroundColor = '#FEF2F2';
            resultDiv.style.color = '#B91C1C';
            resultDiv.innerHTML = '<p>Please enter a valid email address.</p>';
            return;
        }

        if (!hasReminders) {
            resultDiv.style.backgroundColor = '#FEF2F2';
            resultDiv.style.color = '#B91C1C';
            resultDiv.innerHTML = '<p>Please select at least one reminder type.</p>';
            return;
        }

        // Store reminder preference in localStorage
        const reminders = {
            email: email,
            registration: document.getElementById('registration-reminder').checked,
            campaign: document.getElementById('campaign-reminder').checked,
            voting: document.getElementById('voting-reminder').checked,
            results: document.getElementById('results-reminder').checked,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('electionReminders', JSON.stringify(reminders));

        resultDiv.style.backgroundColor = '#F0FDF4';
        resultDiv.style.color = '#15803D';
        resultDiv.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                <span style="font-size: 1.25rem;">🔔</span>
                <strong>Reminders Enabled!</strong>
            </div>
            <p style="margin: 0.5rem 0;">You'll receive email reminders at ${email}</p>
            <p style="margin: 0; font-size: 0.9rem;">Check your email to confirm subscription.</p>
        `;
    };

    // --- Personalized Voter Guidance ---
    window.getPersonalizedGuidance = function() {
        const priority = document.getElementById('priority-select').value;
        const constituency = document.getElementById('guidance-constituency').value;
        const resultDiv = document.getElementById('guidance-result');

        if (!priority || !constituency) {
            resultDiv.style.display = 'block';
            resultDiv.style.backgroundColor = '#FEF2F2';
            resultDiv.style.color = '#B91C1C';
            resultDiv.innerHTML = '<p>Please select both priority and constituency.</p>';
            return;
        }

        // Mock guidance data
        const guidanceData = {
            'education-159': {
                priority: 'Education',
                candidates: [
                    { name: 'Mamata Banerjee', alignment: '85%', reason: 'Strong focus on school infrastructure and teacher welfare programs' },
                    { name: 'Suvendu Adhikari', alignment: '65%', reason: 'Supports education modernization but less on infrastructure' },
                    { name: 'Adv. Srijeeb Biswas', alignment: '90%', reason: 'Advocates for comprehensive educational reform and access' }
                ]
            },
            'health-159': {
                priority: 'Healthcare',
                candidates: [
                    { name: 'Mamata Banerjee', alignment: '75%', reason: 'Expanded state healthcare schemes and hospital network' },
                    { name: 'Suvendu Adhikari', alignment: '70%', reason: 'Promotes private-public partnership in healthcare' },
                    { name: 'Adv. Srijeeb Biswas', alignment: '88%', reason: 'Advocates for accessible healthcare for all citizens' }
                ]
            },
            'economy-159': {
                priority: 'Economy & Jobs',
                candidates: [
                    { name: 'Mamata Banerjee', alignment: '72%', reason: 'Focus on MSME support and local business growth' },
                    { name: 'Suvendu Adhikari', alignment: '85%', reason: 'Strong track record on industrial development' },
                    { name: 'Adv. Srijeeb Biswas', alignment: '70%', reason: 'Advocates for worker welfare and job creation' }
                ]
            }
        };

        const key = `${priority.toLowerCase()}-${constituency}`;
        const guidance = guidanceData[key] || {
            priority: priority,
            candidates: [
                { name: 'Candidate A', alignment: '75%', reason: 'Good match for your priorities' },
                { name: 'Candidate B', alignment: '60%', reason: 'Moderate alignment with your interests' }
            ]
        };

        resultDiv.style.display = 'block';
        resultDiv.style.backgroundColor = 'rgba(79, 70, 229, 0.05)';
        resultDiv.style.color = 'var(--text-primary)';

        let html = `
            <div style="margin-bottom: 1rem;">
                <h4>Personalized Analysis for: <strong>${guidance.priority}</strong></h4>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Based on your priority and candidate positions</p>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        `;

        guidance.candidates.forEach((candidate, index) => {
            const alignmentNum = parseInt(candidate.alignment);
            const color = alignmentNum >= 80 ? '#10B981' : alignmentNum >= 70 ? '#F59E0B' : '#EF4444';

            html += `
                <div style="background: rgba(0,0,0,0.05); padding: 0.75rem; border-radius: 8px; border-left: 4px solid ${color};">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <strong>${candidate.name}</strong>
                        <span style="background: ${color}; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">${candidate.alignment}</span>
                    </div>
                    <p style="margin: 0; font-size: 0.9rem; color: var(--text-secondary);">${candidate.reason}</p>
                </div>
            `;
        });

        html += '</div>';
        resultDiv.innerHTML = html;
    };

    // --- Live Election Updates & Tab Switching ---
    window.switchTab = function(tabName) {
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });

        // Remove active class from all buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Show selected tab
        const selectedTab = document.getElementById(tabName + '-tab');
        if (selectedTab) {
            selectedTab.classList.add('active');
        }

        // Activate clicked button
        event.target.classList.add('active');

        // Simulate API call for live updates
        if (tabName === 'results') {
            simulateLiveResults();
        } else if (tabName === 'news') {
            simulateLiveNews();
        }
    };

    function simulateLiveResults() {
        const resultsTab = document.getElementById('results-tab');
        resultsTab.innerHTML = `
            <div style="padding: 1rem; background: rgba(0,0,0,0.05); border-radius: 8px;">
                <p><strong>Latest Results (Updated: Now)</strong></p>
                <div style="margin-top: 1rem; display: flex; flex-direction: column; gap: 1rem;">
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>Mamata Banerjee (TMC)</span>
                            <span>45.2%</span>
                        </div>
                        <div style="background: rgba(0,0,0,0.1); border-radius: 4px; height: 16px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #4F46E5, #EC4899); width: 45.2%; height: 100%;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>Suvendu Adhikari (BJP)</span>
                            <span>38.7%</span>
                        </div>
                        <div style="background: rgba(0,0,0,0.1); border-radius: 4px; height: 16px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #4F46E5, #EC4899); width: 38.7%; height: 100%;"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>Others</span>
                            <span>16.1%</span>
                        </div>
                        <div style="background: rgba(0,0,0,0.1); border-radius: 4px; height: 16px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #4F46E5, #EC4899); width: 16.1%; height: 100%;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function simulateLiveNews() {
        const newsTab = document.getElementById('news-tab');
        newsTab.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="background: rgba(0,0,0,0.05); padding: 1rem; border-radius: 8px;">
                    <p style="margin: 0; font-weight: 600;">🔴 Breaking: Voting Extended by 2 Hours</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">Due to high turnout, polling booths will remain open until 8 PM today.</p>
                </div>
                <div style="background: rgba(0,0,0,0.05); padding: 1rem; border-radius: 8px;">
                    <p style="margin: 0; font-weight: 600;">📊 Voter Turnout Hits 65%</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">Highest turnout recorded in the last 3 elections.</p>
                </div>
                <div style="background: rgba(0,0,0,0.05); padding: 1rem; border-radius: 8px;">
                    <p style="margin: 0; font-weight: 600;">✅ All Voting Centers Operational</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: var(--text-secondary);">Election Commission confirms smooth functioning at all locations.</p>
                </div>
            </div>
        `;
    }

    // --- Chatbot Functionality ---
    window.sendChatbotMessage = function() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        const messagesDiv = document.getElementById('chatbot-messages');

        if (!message) return;

        // Add user message
        const userMsg = document.createElement('div');
        userMsg.className = 'user-message';
        userMsg.innerHTML = `<p>${escapeHtml(message)}</p>`;
        messagesDiv.appendChild(userMsg);

        // Clear input
        input.value = '';

        // Simulate bot response with delay
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            const botMsg = document.createElement('div');
            botMsg.className = 'bot-message';
            botMsg.innerHTML = `<p>${botResponse}</p>`;
            messagesDiv.appendChild(botMsg);

            // Auto scroll to bottom
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }, 500);

        // Auto scroll to bottom
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    };

    function generateBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();

        // Eligibility responses
        if (lowerMessage.includes('eligible') || lowerMessage.includes('age') || lowerMessage.includes('voter')) {
            return '🤔 To be eligible to vote, you must be: 1) At least 18 years old, 2) An Indian citizen, 3) A resident of your constituency, 4) Not disqualified by law. Use our Eligibility Checker tool for a quick assessment!';
        }

        // Registration responses
        if (lowerMessage.includes('register') || lowerMessage.includes('registration')) {
            return '📝 You can register online at the Election Commission portal (https://electoralsearch.eci.gov.in/). Fill Form 6 with proof of identity and residence. Registration must be completed before the announced deadline!';
        }

        // Voting process
        if (lowerMessage.includes('vote') || lowerMessage.includes('voting') || lowerMessage.includes('cast')) {
            return '🗳️ On voting day: 1) Go to your assigned polling booth with ID proof, 2) Get registered, 3) Your name is checked, 4) You mark your choice on the ballot, 5) Your vote is counted securely. The entire process takes 5-10 minutes!';
        }

        // Polling booth
        if (lowerMessage.includes('booth') || lowerMessage.includes('location') || lowerMessage.includes('where')) {
            return '📍 Use our Polling Booth Locator tool! Enter your Voter ID and Part Number to find your assigned polling station, address, hours, and distance. You can also check the official ECI website.';
        }

        // Candidates
        if (lowerMessage.includes('candidate') || lowerMessage.includes('who') || lowerMessage.includes('party')) {
            return '👥 Use our Voter Guidance tool to get personalized recommendations based on your priorities. You can also search candidates by constituency and compare their promises and party positions.';
        }

        // Documents
        if (lowerMessage.includes('document') || lowerMessage.includes('id') || lowerMessage.includes('paper')) {
            return '📋 Accepted ID proofs: Voter ID, Aadhar Card, Passport, Driving License, PAN Card, or any government-issued ID. Bring one of these to your polling booth!';
        }

        // Results
        if (lowerMessage.includes('result') || lowerMessage.includes('count') || lowerMessage.includes('winner')) {
            return '📊 Check our Live Election Updates tab for real-time results, vote counts, and trends. Results are officially declared by the Election Commission once all votes are counted and verified.';
        }

        // Default response
        return '👋 I can help you with questions about: eligibility, registration, voting process, polling booths, candidates, required documents, and election results. What would you like to know?';
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // --- Initialize FAQ Accordions ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item, index) => {
        const header = item.querySelector('.faq-header');
        
        if (header) {
            header.addEventListener('click', () => {
                // Close other open items
                faqItems.forEach((otherItem, otherIndex) => {
                    if (otherIndex !== index) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // --- Load saved reminders on page load ---
    function loadSavedReminders() {
        const saved = localStorage.getItem('electionReminders');
        if (saved) {
            const reminders = JSON.parse(saved);
            document.getElementById('registration-reminder').checked = reminders.registration;
            document.getElementById('campaign-reminder').checked = reminders.campaign;
            document.getElementById('voting-reminder').checked = reminders.voting;
            document.getElementById('results-reminder').checked = reminders.results;
            document.getElementById('reminder-email').value = reminders.email;
        }
    }

    loadSavedReminders();

    // --- Chatbot Enter Key Handler ---
    const chatbotInput = document.getElementById('chatbot-input');
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatbotMessage();
            }
        });
    }

});
