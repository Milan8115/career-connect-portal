// Core Jobs Database
window.jobsData = [
    {
        id: 1,
        title: 'Frontend Developer',
        company: 'Google',
        location: 'Bangalore',
        salary: '₹8-12 LPA',
        experience: '1-2 Years',
        category: 'Frontend',
        description: 'Build user-focused, accessible web interfaces and translate UI layouts into responsive applications.',
        responsibilities: ['Build responsive web layouts', 'Fix cross-browser bugs', 'Collaborate with design teams'],
        requirements: ['Bachelor Degree in CS', 'Expertise in HTML, CSS, JavaScript'],
        benefits: ['Flexible working hours', 'Premium Medical Insurance']
    },
    {
        id: 2,
        title: 'Senior Backend Engineer',
        company: 'Microsoft',
        location: 'Bangalore',
        salary: '₹18-24 LPA',
        experience: '3-5 Years',
        category: 'Backend',
        description: 'Design secure, scalable REST APIs and cloud services. Optimize databases and system speed.',
        responsibilities: ['Design backend APIs', 'Optimize database queries', 'Monitor cloud server networks'],
        requirements: ['Degree in Engineering', 'Node.js or Python knowledge', 'SQL/NoSQL experience'],
        benefits: ['Onsite food and gym access', 'Health cover for family']
    },
    {
        id: 3,
        title: 'Cloud Solutions Architect',
        company: 'Amazon',
        location: 'Remote',
        salary: '₹15-22 LPA',
        experience: '2-4 Years',
        category: 'Backend',
        description: 'Design Amazon Web Services cloud architectures and set up automated code deployment systems.',
        responsibilities: ['Deploy cloud configurations', 'Build testing pipelines', 'Assess security policies'],
        requirements: ['Degree in Computer Science', 'AWS certification is a plus', 'Docker and Kubernetes'],
        benefits: ['Remote office budget', 'Annual performance bonus']
    },
    {
        id: 4,
        title: 'Machine Learning Specialist',
        company: 'Meta',
        location: 'Delhi',
        salary: '₹22-30 LPA',
        experience: '4+ Years',
        category: 'ML',
        description: 'Train and validate neural networks. Implement AI algorithms for recommendation systems.',
        responsibilities: ['Train custom AI systems', 'Optimize models for mobile devices', 'Research generative ML'],
        requirements: ['Master degree in CS/Maths', 'TensorFlow or PyTorch fluency'],
        benefits: ['Top-tier salary packages', 'Dedicated hardware clusters']
    },
    {
        id: 5,
        title: 'Lead UI/UX Designer',
        company: 'Netflix',
        location: 'Remote',
        salary: '₹14-18 LPA',
        experience: '3-5 Years',
        category: 'UI/UX',
        description: 'Analyze user visual behavior, draw layout mockups, and run visual feedback tests.',
        responsibilities: ['Create mockups in Figma', 'Align screens with design systems', 'Conduct user tests'],
        requirements: ['Figma portfolio', 'Layout and color theory knowledge'],
        benefits: ['Free premium subscription', 'Unlimited paid leave policy']
    },
    {
        id: 6,
        title: 'Cyber Security Analyst',
        company: 'Adobe',
        location: 'Kolkata',
        salary: '₹10-14 LPA',
        experience: '2-3 Years',
        category: 'Cyber Security',
        description: 'Monitor servers for potential threats, conduct threat testing, and configure network firewalls.',
        responsibilities: ['Monitor event log threats', 'Run pen testing security suites', 'Secure network servers'],
        requirements: ['Degree in Cyber Security', 'Kali Linux or BurpSuite basics'],
        benefits: ['Sector V Sector Office', 'Free cab pick and drop']
    },
    {
        id: 7,
        title: 'React Native Developer',
        company: 'Google',
        location: 'Bangalore',
        salary: '₹12-16 LPA',
        experience: '1-2 Years',
        category: 'Frontend',
        description: 'Build cross-platform mobile apps using React Native. Configure deployment scripts for App Stores.',
        responsibilities: ['Develop mobile interfaces', 'Integrate device camera & GPS APIs', 'Fix Android/iOS bugs'],
        requirements: ['JS and React Native skills', 'iOS/Android build setups'],
        benefits: ['Free cafeteria meals', 'Relocation packages support']
    },
    {
        id: 8,
        title: 'Backend Software Architect',
        company: 'Amazon',
        location: 'Bangalore',
        salary: '₹22-28 LPA',
        experience: '3-5 Years',
        category: 'Backend',
        description: 'Direct team programming workflows, establish coding designs, and structure server backends.',
        responsibilities: ['Establish base code designs', 'Do peer reviews on pull requests', 'Structure database layouts'],
        requirements: ['Java, Go, or C# skills', 'Database layout systems'],
        benefits: ['High base salary + stock units', 'Flexible hybrid schedule']
    },
    {
        id: 9,
        title: 'Junior UX Designer',
        company: 'Adobe',
        location: 'Delhi',
        salary: '₹7-10 LPA',
        experience: '1-2 Years',
        category: 'UI/UX',
        description: 'Draw draft screens in Figma, support customer audits, and assist lead designers with layouts.',
        responsibilities: ['Draw wireframes in Figma', 'Assist visual interface testing', 'Present design reports'],
        requirements: ['Visual Arts degree/course', 'Basic Figma design knowledge'],
        benefits: ['Creative Cloud subscription', 'Professional training path']
    },
    {
        id: 10,
        title: 'Data Scientist (NLP / ML)',
        company: 'Microsoft',
        location: 'Delhi',
        salary: '₹16-22 LPA',
        experience: '3-5 Years',
        category: 'ML',
        description: 'Evaluate NLP models, clean text data records, and run algorithms to match user search intent.',
        responsibilities: ['Train text NLP parsers', 'Clean database text archives', 'Verify search results speed'],
        requirements: ['Maths/Data Science degree', 'NLTK or Spacy library skills'],
        benefits: ['Stock award allocations', 'Family medical covers']
    }
];

// Router logic to trigger respective actions on pages
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('jobs-list-container')) {
        initJobsDirectory();
    } else if (document.getElementById('job-details-container')) {
        initJobDetailsView();
    }
});

// 1. Live Job Searching & Filtering Logic
function initJobsDirectory() {
    var searchInput = document.getElementById('jobs-search-input');
    var searchBtn = document.getElementById('jobs-search-btn');
    var listContainer = document.getElementById('jobs-list-container');
    var countDisplay = document.getElementById('jobs-count-display');

    if (!listContainer) return;

    // Read initial search queries from URL parameter
    var urlParams = new URLSearchParams(window.location.search);
    var urlSearch = urlParams.get('search');
    if (urlSearch && searchInput) {
        searchInput.value = urlSearch;
    }

    // Main filter function
    function filterJobs() {
        var query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        
        // Get active categories
        var activeCategories = [];
        document.querySelectorAll('.category-filter').forEach(function(cb) {
            if (cb.checked) activeCategories.push(cb.value);
        });

        // Get active locations
        var activeLocations = [];
        document.querySelectorAll('.location-filter').forEach(function(cb) {
            if (cb.checked) activeLocations.push(cb.value);
        });

        // Filter the jobs list
        var filteredJobs = window.jobsData.filter(function(job) {
            var matchesSearch = !query || 
                job.title.toLowerCase().indexOf(query) !== -1 ||
                job.company.toLowerCase().indexOf(query) !== -1 ||
                job.description.toLowerCase().indexOf(query) !== -1;

            var matchesCategory = activeCategories.length === 0 || activeCategories.indexOf(job.category) !== -1;
            var matchesLocation = activeLocations.length === 0 || activeLocations.indexOf(job.location) !== -1;

            return matchesSearch && matchesCategory && matchesLocation;
        });

        // Render listings count
        if (countDisplay) {
            countDisplay.innerText = filteredJobs.length + ' listings';
        }

        // Render card nodes HTML
        if (filteredJobs.length === 0) {
            listContainer.innerHTML = `
                <div class="jobs-empty-state">
                    <span class="icon">🔍</span>
                    <h3>No Jobs Found</h3>
                    <p>We couldn't find any job listings matching your current criteria. Try adjusting your filters.</p>
                </div>
            `;
            return;
        }

        var html = '';
        filteredJobs.forEach(function(job) {
            var logoHtml = '';
            var isCustomLogo = ['google', 'microsoft', 'amazon'].indexOf(job.company.toLowerCase()) !== -1;
            if (isCustomLogo) {
                logoHtml = '<img src="images/' + job.company.toLowerCase() + '.png" alt="' + job.company + '">';
            } else {
                logoHtml = '<div class="company-text-logo">' + job.company[0] + '</div>';
            }

            html += `
                <div class="job-card">
                    <div class="job-card-logo-wrapper">${logoHtml}</div>
                    <div class="job-card-details">
                        <h3>${job.title}</h3>
                        <span class="job-card-company">${job.company}</span>
                        <div class="job-card-tags">
                            <span class="job-tag job-tag-location">📍 ${job.location}</span>
                            <span class="job-tag job-tag-salary">💰 ${job.salary}</span>
                            <span class="job-tag job-tag-exp">⏱ ${job.experience}</span>
                        </div>
                    </div>
                    <div class="job-card-actions">
                        <a href="job-details.html?id=${job.id}" class="btn btn-secondary">View Details</a>
                        <button onclick="applyJob('${job.title}', '${job.company}')" class="btn btn-primary">Apply Now</button>
                    </div>
                </div>
            `;
        });
        listContainer.innerHTML = html;
    }

    // Attach search and filter event listeners
    if (searchInput) searchInput.oninput = filterJobs;
    if (searchBtn) searchBtn.onclick = filterJobs;
    document.querySelectorAll('.category-filter, .location-filter').forEach(function(cb) {
        cb.onchange = filterJobs;
    });

    // Run filter once to display jobs at startup
    filterJobs();
}

// 2. Global Apply Action
function applyJob(title, company) {
    if (window.showToast) {
        window.showToast('Applied successfully to ' + title + ' at ' + company + '!', 'success');
    } else {
        alert('Applied successfully to ' + title + ' at ' + company + '!');
    }
}
window.applyJob = applyJob;

// 3. Render Job Details View (job-details.html)
function initJobDetailsView() {
    var detailsContainer = document.getElementById('job-details-container');
    if (!detailsContainer) return;

    var urlParams = new URLSearchParams(window.location.search);
    var id = parseInt(urlParams.get('id'), 10);

    // Find matching job in database
    var job = null;
    for (var i = 0; i < window.jobsData.length; i++) {
        if (window.jobsData[i].id === id) {
            job = window.jobsData[i];
            break;
        }
    }

    if (!job) {
        detailsContainer.innerHTML = `
            <div class="jobs-empty-state" style="margin: 4rem auto; max-width: 600px;">
                <span class="icon">⚠️</span>
                <h3>Job Listing Not Found</h3>
                <p>The job details page you are trying to view does not exist or has expired.</p>
                <a href="jobs.html" class="btn btn-primary" style="margin-top: 20px;">Return to Directory</a>
            </div>
        `;
        return;
    }

    // Change title bar
    document.title = job.title + ' - ' + job.company + ' | CareerConnect';

    var logoHtml = '';
    var isCustomLogo = ['google', 'microsoft', 'amazon'].indexOf(job.company.toLowerCase()) !== -1;
    if (isCustomLogo) {
        logoHtml = '<img src="images/' + job.company.toLowerCase() + '.png" alt="' + job.company + '">';
    } else {
        logoHtml = '<div class="company-text-logo" style="font-size:2.2rem; font-weight:800; color:#2563eb;">' + job.company[0] + '</div>';
    }

    // Loop lists contents to plain strings
    var respHtml = '';
    job.responsibilities.forEach(function(resp) {
        respHtml += '<li><span class="list-bullet">✓</span><span class="list-text">' + resp + '</span></li>';
    });

    var reqHtml = '';
    job.requirements.forEach(function(req) {
        reqHtml += '<div class="req-badge"><span class="badge-icon">⚙</span><span class="badge-text">' + req + '</span></div>';
    });

    var benHtml = '';
    job.benefits.forEach(function(benefit) {
        benHtml += '<li><span class="benefit-check">✔</span><span>' + benefit + '</span></li>';
    });

    detailsContainer.innerHTML = `
        <div class="details-banner">
            <div class="banner-logo-wrapper">${logoHtml}</div>
            <div class="banner-main-info">
                <h1>${job.title}</h1>
                <div class="company-row">
                    <span class="company-name">${job.company}</span>
                    <span class="badge-category">${job.category}</span>
                </div>
                <div class="details-tags">
                    <span class="detail-tag">📍 ${job.location}</span>
                    <span class="detail-tag">💰 ${job.salary}</span>
                    <span class="detail-tag">⏱ ${job.experience}</span>
                </div>
            </div>
            <div class="banner-action">
                <button onclick="applyJob('${job.title}', '${job.company}')" class="btn btn-primary btn-large">Apply Now</button>
            </div>
        </div>
        <div class="details-body-grid">
            <div class="details-main-content">
                <section class="details-section">
                    <h2>Job Description</h2>
                    <p>${job.description}</p>
                </section>
                <section class="details-section">
                    <h2>Responsibilities</h2>
                    <ul class="details-list">${respHtml}</ul>
                </section>
                <section class="details-section">
                    <h2>Requirements</h2>
                    <div class="requirements-grid">${reqHtml}</div>
                </section>
            </div>
            <div class="details-sidebar-content">
                <div class="benefits-card">
                    <h3>Benefits & Perks</h3>
                    <ul class="benefits-list">${benHtml}</ul>
                    <button onclick="applyJob('${job.title}', '${job.company}')" class="btn btn-primary btn-full-width" style="margin-top: 20px;">Apply Now</button>
                </div>
            </div>
        </div>
    `;
}
