// Function to generate the social media links HTML (Simple)
function getSocialMediaHtml() {
    return `<div class="social-box">
                <p>Follow us on social media :</p>
                <a href="https://www.instagram.com" target="_blank"><img src="image11.jpg"></a>
                <a href="https://www.facebook.com" target="_blank"><img src="image4.jpg"></a>
                <a href="https://www.twitter.com" target="_blank"><img src="image9.jpg"></a>
                <a href="https://www.youtube.com" target="_blank"><img src="image10.jpg"></a>
            </div>`;
}
// Function to generate the email form HTML (Simple)
// MODIFIED: Added Web3Forms action, method, and access_key for simple form submission.
function getEmailFormHtml() {
    return `
    <div class="message-container">
        <form class="message-form" action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" value="11f4d967-9885-4454-a515-f3246e07e641">
            <input type="hidden" name="subject" value="New Email Signup (Simple Form)">
            <input type="email" name="Email" placeholder="Enter your email..." class="message-input" required>
            <button type="submit" class="send-btn">Send <span>→</span></button>
        </form>
        <div class="success-message" id="successMessage">
            Email submitted successfully!
        </div>
    </div>`; 
}

// Function to generate the complex contact form (for 'Contact Us' page only)
function getNewContactFormHtml() {
    // MODIFIED: Form uses Web3Forms action, method, and access_key, and inputs have name attributes.
    return `
    <div class="contact-form-container">
        <form class="web3form-submit-form" action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" value="11f4d967-9885-4454-a515-f3246e07e641">
            <input type="hidden" name="subject" value="New Contact Form Submission">
            <div class="form-group">
                <div class="form-control">
                    <label for="name">Name *</label>
                    <input type="text" id="name" name="Name" placeholder="Name" required>
                </div>
                <div class="form-control">
                    <label for="organisation">Organisation *</label>
                    <input type="text" id="organisation" name="Organisation" placeholder="Organisation" required>
                </div>
            </div>
            <div class="form-group">
                <div class="form-control">
                    <label for="emailId">Email Id *</label>
                    <input type="email" id="emailId" name="Email" placeholder="Email Id" required>
                </div>
                <div class="form-control">
                    <label for="phone">Phone Number *</label>
                    <input type="tel" id="phone" name="Phone Number" placeholder="Phone Number" required>
                </div>
            </div>
            <div class="form-control full-width" style="margin-bottom: 20px;">
                <label for="query">What is my query about? *</label>
                <select id="query" name="Query Subject" required>
                    <option value="" disabled selected>Select Query</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Project Proposal">Project Proposal</option>
                    <option value="Careers">Careers</option>
                    <option value="Maintenance">Maintenance</option>
                </select>
            </div>
            <div class="form-control full-width">
                <label for="message">Start typing here... *</label>
                <textarea id="message" name="Message" placeholder="Start typing here..." rows="5" required></textarea>
            </div>
            <button type="submit" class="submit-btn">Submit</button>
        </form>
        <div class="success-message-full" id="successMessageFull">
            Form submitted successfully! We will contact you shortly.
        </div>
    </div>`;
}

// Function to generate the canonical moving sector carousel HTML (Used for Home and Sectors pages)
function getSectorCarouselHtml() {
    return `
    <div class="scrolling-wrapper">
        <button class="arrow-btn prev-btn">❮</button>
        <button class="arrow-btn next-btn">❯</button>
        <div class="scrolling-track">
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image8.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image8.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('urban'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image6.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image6.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image6.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image6.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image6.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Urban construction"> <div class="image-overlay"> <h3>Urban Area Infrastructure</h3> <p>Roads, flyovers, and traffic systems.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Water Dam"> <div class="image-overlay"> <h3>Water Projects</h3> <p>Dams, reservoirs, and pipelines.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('transportation'); return false;"> <img src="image6.jpg" alt="Transportation"> <div class="image-overlay"> <h3>Transportation Systems</h3> <p>Road networks, bridges, and public transit.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image30.jpg" alt="Hospital construction"> <div class="image-overlay"> <h3>Hospitals & Schools</h3> <p>State-of-the-art facilities and maintenance.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('earth work'); return false;"> <img src="image14.jpg" alt="Earth Moving Equipment"> <div class="image-overlay"> <h3>Earth Work</h3> <p>Excavation, grading, and site preparation.</p> <span class="view-link">Explore →</span> </div> </a>
            
        </div>
    </div>`;
}

// Transportation Carousel (With buttons)
function getTransportationCarouselHtml() {
    return `
    <div class="scrolling-wrapper">
        <button class="arrow-btn prev-btn">❮</button>
        <button class="arrow-btn next-btn">❯</button>
        <div class="scrolling-track">
            <a href="#" class="carousel-item" return false;"> <img src="image8.jpg" alt="Pipes being transported"> <div class="image-overlay"> <h3>Logistics & Supply Chains</h3> <p>Efficient movement of materials and infrastructure components.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image27.jpg" alt="Road Grader at work"> <div class="image-overlay"> <h3>Road Construction & Paving</h3> <p>Laying new expressways and maintaining existing road networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image28.jpg" alt="Urban Building Construction"> <div class="image-overlay"> <h3>Bridges and Flyovers</h3> <p>Engineering solutions to reduce urban congestion and connect areas.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image8.jpg" alt="Excavator at road site"> <div class="image-overlay"> <h3>Site Development</h3> <p>Preparing land and foundations for major transport projects.</p> <span class="view-link">Explore →</span> </div> </a>
            
            <a href="#" class="carousel-item" return false;"> <img src="image27.jpg" alt="Pipes being transported"> <div class="image-overlay"> <h3>Logistics & Supply Chains</h3> <p>Efficient movement of materials and infrastructure components.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image28.jpg" alt="Road Grader at work"> <div class="image-overlay"> <h3>Road Construction & Paving</h3> <p>Laying new expressways and maintaining existing road networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image8.jpg" alt="Urban Building Construction"> <div class="image-overlay"> <h3>Bridges and Flyovers</h3> <p>Engineering solutions to reduce urban congestion and connect areas.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image27.jpg" alt="Excavator at road site"> <div class="image-overlay"> <h3>Site Development</h3> <p>Preparing land and foundations for major transport projects.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" return false;"> <img src="image28.jpg" alt="Pipes being transported"> <div class="image-overlay"> <h3>Logistics & Supply Chains</h3> <p>Efficient movement of materials and infrastructure components.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image8.jpg" alt="Road Grader at work"> <div class="image-overlay"> <h3>Road Construction & Paving</h3> <p>Laying new expressways and maintaining existing road networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image27.jpg" alt="Urban Building Construction"> <div class="image-overlay"> <h3>Bridges and Flyovers</h3> <p>Engineering solutions to reduce urban congestion and connect areas.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image28.jpg" alt="Excavator at road site"> <div class="image-overlay"> <h3>Site Development</h3> <p>Preparing land and foundations for major transport projects.</p> <span class="view-link">Explore →</span> </div> </a>

            <a href="#" class="carousel-item" return false;"> <img src="image8.jpg" alt="Pipes being transported"> <div class="image-overlay"> <h3>Logistics & Supply Chains</h3> <p>Efficient movement of materials and infrastructure components.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image27.jpg" alt="Road Grader at work"> <div class="image-overlay"> <h3>Road Construction & Paving</h3> <p>Laying new expressways and maintaining existing road networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image28.jpg" alt="Urban Building Construction"> <div class="image-overlay"> <h3>Bridges and Flyovers</h3> <p>Engineering solutions to reduce urban congestion and connect areas.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image27.jpg" alt="Excavator at road site"> <div class="image-overlay"> <h3>Site Development</h3> <p>Preparing land and foundations for major transport projects.</p> <span class="view-link">Explore →</span> </div> </a>
        </div>
    </div>`;
}

// Hospitals & Schools Carousel (With buttons)
function getHospitalsCarouselHtml() {
    return `
    <div class="scrolling-wrapper">
        <button class="arrow-btn prev-btn">❮</button>
        <button class="arrow-btn next-btn">❯</button>
        <div class="scrolling-track">
           
            <a href="#" class="carousel-item" return false;"> <img src="image1.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image29.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image30.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image31.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image32.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image1.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image29.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image30.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image31.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image1.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image29.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image30.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image31.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image32.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image1.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image29.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image30.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image31.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a> <a href="#" class="carousel-item" onclick="showContent('hospitals'); return false;"> <img src="image1.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image29.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image30.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image31.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image32.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image1.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image29.jpg" alt="Modern Hospital Construction"> <div class="image-overlay"> <h3>Hospitals Facilities</h3> <p>Building state-of-the-art medical and patient care infrastructure.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image30.jpg" alt="Construction Site Meeting"> <div class="image-overlay"> <h3>Quality and Safety</h3> <p>Ensuring compliance and safety standards on all public facility projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image31.jpg" alt="Workers on Building Site"> <div class="image-overlay"> <h3>Educational Infrastructure</h3> <p>Constructing durable and efficient schools for future generations.</p> <span class="view-link">Explore →</span> </div> </a>
        </div>
    </div>`;
}

// Earth Work Carousel (With buttons)
function getEarthworkCarouselHtml() {
    return `
    <div class="scrolling-wrapper">
        <button class="arrow-btn prev-btn">❮</button>
        <button class="arrow-btn next-btn">❯</button>
        <div class="scrolling-track">
            <a href="#" class="carousel-item" return false;"> <img src="image22.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image23.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image24.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image25.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image26.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image22.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image23.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image24.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image25.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image22.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image23.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image24.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image25.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image26.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image22.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image23.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image24.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image25.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a><a href="#" class="carousel-item" return false;"> <img src="image22.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image23.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image24.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image25.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image26.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image22.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image23.jpg" alt="Multiple Excavators"> <div class="image-overlay"> <h3>Site Preparation</h3> <p>Mass excavation, trenching, and ground stabilization for major projects.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image24.jpg" alt="Excavator next to road"> <div class="image-overlay"> <h3>Grading and Leveling</h3> <p>Precision earth shaping and compacting for road and foundation beds.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" return false;"> <img src="image25.jpg" alt="Road Grader at sunset"> <div class="image-overlay"> <h3>Road Base Development</h3> <p>Creating the foundational layers for durable transportation networks.</p> <span class="view-link">Explore →</span> </div> </a>
        </div>
    </div>`;
}

// NEW FUNCTION: Urban Area Carousel (With buttons)
function getUrbanAreaCarouselHtml() {
    return `
    <div class="scrolling-wrapper">
        <button class="arrow-btn prev-btn">❮</button>
        <button class="arrow-btn next-btn">❯</button>
        <div class="scrolling-track">
            <a href="#" class="carousel-item" onclick="showContent('urban'); return false;"> <img src="image1.jpg" alt="High-rise construction"> <div class="image-overlay"> <h3>Building and Towers</h3> <p>Developing high-rise buildings and commercial complexes.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('urban'); return false;"> <img src="image7.jpg" alt="Engineers on construction site"> <div class="image-overlay"> <h3>Roads and Flyovers</h3> <p>Constructing major urban transportation links and traffic systems.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image8.jpg" alt="Large pipes for urban utilities"> <div class="image-overlay"> <h3>Urban Utility Networks</h3> <p>Laying large pipes for water, sewage, and drainage systems.</p> <span class="view-link">Explore →</span> </div> </a>
            
            <a href="#" class="carousel-item" onclick="showContent('urban'); return false;"> <img src="image1.jpg" alt="High-rise construction"> <div class="image-overlay"> <h3>Building and Towers</h3> <p>Developing high-rise buildings and commercial complexes.</p> <span class="urban-h2">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('urban'); return false;"> <img src="image7.jpg" alt="Engineers on construction site"> <div class="image-overlay"> <h3>Roads and Flyovers</h3> <p>Constructing major urban transportation links and traffic systems.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image8.jpg" alt="Large pipes for urban utilities"> <div class="image-overlay"> <h3>Urban Utility Networks</h3> <p>Laying large pipes for water, sewage, and drainage systems.</p> <span class="view-link">Explore →</span> </div> </a>
        </div>
    </div>`;
}

// NEW FUNCTION: Water Projects Carousel (With buttons)
function getWaterProjectsCarouselHtml() {
    return `
    <div class="scrolling-wrapper">
        <button class="arrow-btn prev-btn">❮</button>
        <button class="arrow-btn next-btn">❯</button>
        <div class="scrolling-track">
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Large concrete dam"> <div class="image-overlay"> <h3>Dam Construction</h3> <p>Designing and building major dams for water storage and power generation.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image6.jpg" alt="Large pipes being transported"> <div class="image-overlay"> <h3>Pipeline Networks</h3> <p>Installation of long-distance pipelines for water distribution.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image8.jpg" alt="Pipes loaded on trucks"> <div class="image-overlay"> <h3>Water Distribution Logistics</h3> <p>Managing the transport and delivery of materials for water projects.</p> <span class="view-link">Explore →</span> </div> </a>
            
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image2.jpg" alt="Large concrete dam"> <div class="image-overlay"> <h3>Dam Construction</h3> <p>Designing and building major dams for water storage and power generation.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image6.jpg" alt="Large pipes being transported"> <div class="image-overlay"> <h3>Pipeline Networks</h3> <p>Installation of long-distance pipelines for water distribution.</p> <span class="view-link">Explore →</span> </div> </a>
            <a href="#" class="carousel-item" onclick="showContent('water'); return false;"> <img src="image8.jpg" alt="Pipes loaded on trucks"> <div class="image-overlay"> <h3>Water Distribution Logistics</h3> <p>Managing the transport and delivery of materials for water projects.</p> <span class="view-link">Explore →</span> </div> </a>
        </div>
    </div>`;
}


// Function to display content based on button clicks
function showContent(section) {
    let content = '';
    
    // Define the new RS Banner content with onclick handlers
    const rsBannerContent = `
    <div class="rs-banner">
        <div class="rs-slides-container">
            
            <div class="rs-slide-item active" data-index="0" style="background-image: url('image1.jpg');" onclick="showContent('hospitals')">
                <div class="rs-text-overlay">
                    <h1>HOSPITAL & SCHOOLS</h1>
                    <p>RS Infra constructs state-of-the-art hospitals and schools to meet modern needs. 
                    The company focuses on building infrastructure that is both durable and efficient, contributing to quality healthcare and education for communities.</p>
                </div>
            </div>

            <div class="rs-slide-item" data-index="1" style="background-image: url('image2.jpg');" onclick="showContent('water')">
                <div class="rs-text-overlay">
                    <h1>WATER</h1>
                    <p>We design and construct dams to ensure reliable water storage for communities.
                    Reservoirs are built to maintain consistent water supply during dry periods.</p>
                </div>
            </div>

            <div class="rs-slide-item" data-index="2" style="background-image: url('image14.jpg');" onclick="showContent('earth work')">
                <div class="rs-text-overlay">
                    <h1>EARTH WORK</h1>
                    <p>RS Infra specializes in earthwork projects that form the foundation of all construction activities.</p>
                </div>
            </div>

        </div>
        
        <div class="rs-slider-dots">
            <div class="rs-dot active" data-index="0"></div>
            <div class="rs-dot" data-index="1"></div>
            <div class="rs-dot" data-index="2"></div>
        </div>
        
    </div>
    `;

    if (section === 'home') {
        content = `
            ${rsBannerContent}
            <div class=about_as_title>
            <h2>ABOUT AS</h2></div>
            <div class="about-us-box">
                <h2>Welcome to RS Infra</h2>
                <p>We build infrastructure that shapes communities and improves lives.</p>
                <h5>About Us</h5>
                <h2>RS Infra</h2>
                <h5>#RoadsToProgress #SchoolsForTomorrow #HospitalsForHealthierIndia</h5>
                <p>RS Infra is a growing second-stage construction company committed to building essential infrastructure for communities.
                We specialize in constructing roads, bridges, and transportation networks that connect people and places. 
                Our expertise extends to developing hospitals, schools, and other public service facilities that improve everyday life.</p>
                <button onclick="showContent('About Us')" class="know-more-btn">Know More -></button>
            </div>
            <div class="landmark-1">
                <div class="landmark-section">
                    <h1>LANDMARK PROJECTS</h1>
                    <div class="hashtags">
                        <span>#StrongFoundationForStrongNation</span>
                        <span>#BuildingNation</span>
                        <span>#TransformingLives</span>
                    </div>

                    <div class="project-slider">
                        <div class="project-card">
                            
                            <div class="slides-container">
                                <div class="slide active-slide">
                                    <img id="projectImage" src="" alt="Project Image">
                                </div>
                            </div>

                            <div class="nav-arrow arrow-left" id="prevBtn">&larr;</div>
                            <div class="nav-arrow arrow-right" id="nextBtn">&rarr;</div>

                            <div class="text-overlay">
                                <div class="project-details">
                                    <div class="project-title" id="projectTitle">
                                        
                                    </div>
                                    <div class="project-description" id="projectDescription">
                                        
                                    </div>
                                </div>
                                <a href="#" class="read-more-btn">
                                    &nearr;
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            ${getSectorCarouselHtml()}
        `;
        content += getSocialMediaHtml();
        content += getEmailFormHtml();

    } else if (section === 'About Us') {
        content = `<div class="about-section">
                        <h1 class="about-title">About Us</h1>
                            <div class="us">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>About</a>
                        </div>
                    </div>

                    <div class="about">
                        <h2>About Us</h2>
                    <h5>#RoadsToProgress #SchoolsForTomorrow #HospitalsForHealthierIndia</h5></div>
                    <div class="about-as-paragraph">
                        <p>RS Infra is a growing second-stage construction company committed to building essential infrastructure for communities. 
                            We specialize in constructing roads, bridges, and transportation networks that connect people and places.
                            Our expertise extends to developing hospitals, schools, and other public service facilities that improve everyday life.
                            We take pride in delivering modern and efficient hospital infrastructure to support quality healthcare. 
                            Our team also undertakes major civil engineering projects, including dam construction and water management systems. 
                            With experience in earthwork, site development, and paving, we ensure durability and safety in every project. 
                            We adopt advanced techniques and quality materials to meet the highest industry standards. Our projects aim to enhance connectivity, public services, and sustainable growth in urban and rural areas.
                            RS Infra is dedicated to timely delivery, transparency, and client satisfaction. We build not just structures, but the foundation for stronger and better communities.
                        </p>
                    </div>`;
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    } else if (section === 'who') {
        content = `<div class="banner-section">
                        <h1 class="main-title">Who We Are</h1>
                        <div class="breadcrumb">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a href="/about">About</a>
                            </div>
                    </div>
                    <div class="who-we">
                    <h2>Who We Are</h2></div>
                    <div class="who-we-are">
                    <p>RS Infra Pvt. Ltd. is a fast-growing infrastructure company.
                        We specialize in building essential structures such as roads, hospitals, schools, and dams. 
                        Our focus is on delivering high-quality and reliable projects for communities. 
                        We also undertake water management projects to ensure a consistent water supply.
                        Our team is committed to adopting advanced techniques and using quality materials. 
                        We take pride in enhancing connectivity, public services, and sustainable growth. 
                        RS Infra is dedicated to timely delivery, transparency, and client satisfaction.
                        We build the foundations for stronger and better communities.
                    </p>
                    
                </div>
                <div class="philosophy-section">
                    <div class="philosophy-header">
                        <h1>Our Brand<br>Philosophy</h1>
                    </div>
                    <div class="philosophy-content">
                        <div class="philosophy-card">
                            <h2>Simplify</h2>
                            <p>Simplifying the lives of our customers is the essence of everything we do. 
                            We have the engineering capability and domain expertise to simplify complex projects and build optimum solutions as per our customer's needs.</p>
                        </div>
                        <div class="philosophy-card">
                            <h2>Create</h2>
                            <p>We leverage technology, advanced construction methods and collaboration between diverse specialists to ensure on-time execution of projects. Working with integrity, we ensure that all our solutions are infused with the highest standards of quality and safety.</p>
                        </div> 
                    </div>
                </div>
                <div class="person-image">
    <h1>Senior Leader</h1>
    <img src="image7.jpg" style="height: 350px; width: 350px;">
</div>   
                `;
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    } else if (section === 'vision') {
        content = `<div class="vision">
        <h2>Vision & Values</h2></div>
        <div class="values">
           <p>Our vision is to be a leader in the infrastructure industry, known for innovation and sustainability. 
                We strive to contribute significantly to the nation's growth through world-class construction.
                Our core values include Integrity, ensuring we always operate with honesty and ethical standards.
                We are committed to Excellence in all aspects of our work, from design to execution. 
                Innovation drives us to adopt new techniques and solutions for complex challenges. 
                Our dedication to Sustainability ensures we build responsibly for the future.
                Finally, our unwavering Commitment to our clients and projects guarantees we deliver on our promises.
            </p>
        </div>
        <section class="values-section">
    <h1 class="section-title">Values</h1>
    
    <div class="values-grid">
        
        <div class="value-item">
            <div class="icon-circle red">
                <img src="path/to/safety_icon.png" alt="Safety Icon">
            </div>
            <div class="value-content">
                <h2 class="red-text">Safety and Integrity first</h2>
                <ul>
                    <li>Ensure that every life is precious.</li>
                    <li>Alert all unsafe conditions and correct them under all circumstances.</li>
                    <li>Take precautions to avoid every accident.</li>
                    <li>Don't encourage giving or accepting bribes or favours, small or big.</li>
                    <li>We are Tata's – Do the right things always.</li>
                </ul>
            </div>
        </div>
        
        <div class="value-item">
            <div class="icon-circle orange">
                 <img src="path/to/accountability_icon.png" alt="Accountability Icon">
            </div>
            <div class="value-content">
                <h2 class="orange-text">Accountability</h2>
                <ul>
                    <li>Think and act long-term.</li>
                    <li>Own responsibility for successes and failures of self/team.</li>
                    <li>Take the ownership for the current and future outcomes.</li>
                    <li>Use all resources in a fair and judicious manner.</li>
                    <li>Deliver what you commit.</li>
                </ul>
            </div>
        </div>
        
        <div class="value-item">
            <div class="icon-circle green">
                <img src="path/to/collaboration_icon.png" alt="Collaboration Icon">
            </div>
            <div class="value-content">
                <h2 class="green-text">Collaboration and Inclusion</h2>
                <ul>
                    <li>Be transparent and seek expertise outside your ecosystem for better results.</li>
                    <li>Encourage your teams to collaborate with other teams.</li>
                    <li>Ensure that your team is a diversified one.</li>
                    <li>Set collective goals, not individual targets.</li>
                </ul>
            </div>
        </div>
        
        <div class="value-item">
            <div class="icon-circle blue">
                <img src="path/to/value_icon.png" alt="Value Icon">
            </div>
            <div class="value-content">
                <h2 class="blue-text">Value Consciousness</h2>
                <ul>
                    <li>Grow our business by executing the strategy.</li>
                    <li>Optimize use of natural resources and eliminate every wastage.</li>
                    <li>Deliver consistent, predictable, profitable projects.</li>
                    <li>Acquire commercial and business acumen.</li>
                </ul>
            </div>
        </div>
        
    </div>
</section>`;
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    }
    else if (section === 'Sectors') {
        content = `<div class="sector">
            <h2>Sectors</h2></div>
            <div class="sector-paragraph">
                <p>RS Infra maintains and develops key infrastructure across several vital sectors.
                    In Urban Area Infrastructure, we focus on creating and maintaining efficient road networks, flyovers, and traffic systems to ensure smooth urban mobility. 
                    Our Water Projects division manages essential facilities like dams, reservoirs, and pipelines to secure a reliable and clean water supply for communities and industries. 
                    Our Transportation work involves the upkeep of road networks, bridges, and public transit hubs to enhance connectivity and support economic growth. 
                    Finally, in the Hospitals & Schools sector, we are dedicated to maintaining state-of-the-art facilities that are safe and functional, ensuring quality healthcare and education for everyone.
                    We are committed to diligently maintaining all of our projects to enhance community life.
               </p>
            </div>
            ${getSectorCarouselHtml()}`; 
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    }
    else if (section === 'urban') {
        content = `<div class="urban-section">
                        <h1 class="urban-title">Urban Area</h1>
                            <div class="urban-u">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>Urban Area</a>
                        </div>
                    </div>
        
        <div class="urban-paragraph">
           <p>We design and build modern roads, flyovers, and bridges that improve city connectivity.
                Our projects include smart traffic management systems for smoother transportation.
                We construct pedestrian-friendly walkways and cycling tracks for safer mobility. 
                Urban parks and green spaces are integrated to enhance community well-being.
                We develop drainage and water management systems to prevent urban flooding. 
                Public transportation hubs, including bus and metro stations, are carefully planned.
                We implement sustainable building practices to reduce environmental impact. 
                Street lighting and energy-efficient solutions ensure safety and efficiency.
                Community facilities such as markets, parking spaces, and plazas are included.
                Our goal is to create cities that are functional, safe, and enjoyable for residents.
            </p>
        </div>`;
        content += getUrbanAreaCarouselHtml(); // ADDED
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    } else if (section === 'water') {
        content =`<div class="water-section">
                        <h1 class="water-title">Water Dam</h1>
                            <div class="water-w">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>Water Dam</a>
                        </div>
                    </div>
                  <div class="water-paragraph">
                   <p>We design and construct dams to ensure reliable water storage for communities.
                     Reservoirs are built to maintain consistent water supply during dry periods. 
                     Our team installs efficient pipelines for safe and timely water distribution. 
                     Water treatment facilities are integrated to provide clean and safe drinking water. 
                     We implement sustainable water management systems to conserve resources. 
                     Flood control measures are included in urban and rural water projects.
                     Irrigation systems are developed to support agriculture and food security. 
                     Rainwater harvesting and storage solutions are incorporated for sustainability. 
                     We monitor water quality and usage to optimize efficiency and reduce waste. 
                     Our projects aim to secure long-term water availability for both people and industry.
                    </p>
                </div>`;
        content += getWaterProjectsCarouselHtml(); // ADDED
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    } else if (section === 'transportation') {
        content = `<div class="transpotation-h2">
                     <h2>Transportation</h2> </div>
                     <div class="transpotation-section">
                        <h3 class="transpotation-title">Transpotation</h3>
                            <div class="transpotation-t">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>Transpotation</a>
                        </div>
                    </div>
                <div class="transpotation-paragraph">
                   <p>We design and build modern road networks to connect cities and towns efficiently. 
                     Expressways are constructed to reduce travel time and improve safety for commuters.
                     Bridges and flyovers are developed to ease traffic congestion in busy areas.
                     Public transit infrastructure, such as bus lanes and metro stations, is integrated.
                     We focus on sustainable transportation solutions, including bike lanes and pedestrian paths. 
                     Traffic management systems are installed to ensure smooth flow and minimize accidents. 
                     High-quality materials and construction techniques are used for durability and safety. 
                     We plan routes to connect industrial, commercial, and residential zones effectively.
                     Regular maintenance programs are included to ensure long-term reliability of roads.
                     Our projects aim to enhance overall mobility, economic growth, and regional connectivity.
                    </p>
                   </div>`;
        content += getTransportationCarouselHtml();
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    } else if (section === 'hospitals') {
        content = `<div class="hospital-section">
                        <h3 class="hospital-title">Hospital & School</h3>
                            <div class="hospital-h">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>Hospital & School</a>
                        </div>
                    </div>
        <div class="hospital-paragraph">
            <p>RS Infra constructs state-of-the-art hospitals and schools to meet modern needs. 
                The company focuses on building infrastructure that is both durable and efficient, contributing to quality healthcare and education for communities.
                Their projects include the development of public service facilities that enhance the well-being of residents. 
                RS Infra ensures that hospitals are equipped with modern infrastructure to support quality healthcare delivery.
                Similarly, schools are constructed with advanced facilities to provide an optimal learning environment. 
                The company's work aims to build essential infrastructure that improves the lives of people in both urban and rural areas.
                They are committed to delivering projects on time while maintaining transparency and client satisfaction. 
                RS Infra builds not just structures, but also the foundations for stronger and healthier communities. 
                Their dedication to excellence is evident in every hospital and school they build.
            </p>
       </div>`;         
        content += getHospitalsCarouselHtml(); 
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    }
    else if(section ==='earth work'){
         content=`<div class='earth'>
         <h2>EARTH WORK</h2>
         <div class="earth-section">
                        <h3 class="earth-title">Earth Work</h3>
                            <div class="earth-e">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>Earth Work</a>
                        </div>
                    </div>
             <div class="earth-paragraph">
             <p>RS Infra specializes in earthwork projects that form the foundation of all construction activities. 
                 The company employs advanced techniques and equipment to ensure efficient excavation, grading, and site preparation.
                 Their expertise includes managing soil erosion, sediment control, and environmental protection during earthmoving operations.
                 RS Infra's team is skilled in handling various soil types and geological conditions, ensuring stability and safety.
                 They prioritize sustainability by implementing eco-friendly practices in all earthwork activities.
                 The company's commitment to quality is evident in their meticulous planning and execution of earthwork projects.
                 RS Infra collaborates with clients to deliver customized solutions that meet specific project requirements.
                 Their earthwork services are essential for the successful completion of infrastructure projects across sectors.
             </p>
         </div>`;
        content += getEarthworkCarouselHtml(); 
        content += getSocialMediaHtml();
        content += getEmailFormHtml();
    }
    else if (section === 'contact') {
        // Complex contact page logic
        const contactSocialHtml = `
            <div class="social-box-contact">
                <p>Follow us on social media :</p>
                <a href="https://www.instagram.com" target="_blank"><img src="image11.jpg"></a>
                <a href="https://www.facebook.com" target="_blank"><img src="image4.jpg"></a>
                <a href="https://www.twitter.com" target="_blank"><img src="image9.jpg"></a>
                <a href="https://www.youtube.com" target="_blank"><img src="image10.jpg"></a>
            </div>`;
            
        content = `
        <div class="contact-section" >
                        <h3 class="contact-title">Contact Us</h3>
                            <div class="contact-c">
                            <a href="#" onclick="showContent('home'); return false;">Home</a>
                            <span class="separator">>></span>
                            <a>Contact Us</a>
                        </div>
                    </div>
            
            <h2>Contact Us</h2>
            <p>Email: rnani7508@gmail.com<br>Phone: +91 8885439267</p>
            ${getNewContactFormHtml()}
            ${contactSocialHtml}`; // Social media is now after the form.
    } 
    
    const navButtons = document.getElementById('navButtons');
    if (navButtons.classList.contains('show')) {
        navButtons.classList.remove('show');
    }

    document.getElementById('aboutContent').innerHTML = content;
    
    // Initialize required scripts after content is loaded
    if (section === 'home') {
        runCarouselScript(); // Initializes the main header image slider
    }
    
    // UPDATED: Include all pages with the scrolling carousel
    if (section === 'home' || section === 'Sectors' || section === 'transportation' || section === 'hospitals' || section === 'earth work' || section === 'urban' || section === 'water') {
        // Initialize the moving sector carousel
        if (typeof initializeMovingCarousel === 'function') {
            setTimeout(initializeMovingCarousel, 100);
        }
    }
}

function toggleMenu() {
    const navButtons = document.getElementById('navButtons');
    navButtons.classList.toggle('show');
}
showContent('home');

// MODIFIED: Update the event listener to handle both form types
document.addEventListener('submit', function(event) {
    const form = event.target;
    
    // 1. Handle the complex Web3Forms submission form (web3form-submit-form)
    if (form.classList.contains('web3form-submit-form')) {
        event.preventDefault(); // Intercept form submission
        
        const successMessage = document.getElementById('successMessageFull');
        const formData = new FormData(form);

        fetch(form.action, {
            method: form.method,
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // Clear the form fields after successful submission
                form.querySelectorAll('input, select, textarea').forEach(field => {
                    if (field.type === 'email' || field.type === 'text' || field.type === 'tel' || field.tagName === 'TEXTAREA') {
                        field.value = '';
                    } else if (field.tagName === 'SELECT') {
                        field.selectedIndex = 0; // Reset dropdown
                    }
                });
                
                // Display success message
                successMessage.style.display = 'block';
                setTimeout(function() {
                    successMessage.style.display = 'none';
                }, 3000);
            } else {
                console.error('Web3Forms submission failed for complex form');
            }
        })
        .catch(error => {
            console.error('Error submitting the complex form:', error);
        });
        return;
    }
    
    // 2. Handle the simple email form submission (message-form)
    if (form.classList.contains('message-form')) {
        event.preventDefault();

        const successMessage = form.closest('.message-container').querySelector('.success-message');
        const formData = new FormData(form);

        fetch(form.action, { // Use form.action which now contains the Web3Forms URL
            method: form.method,
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
             // We show success locally regardless of fetch status for better simple UX, but clear the field.
             form.querySelector('.message-input').value = '';
             successMessage.style.display = 'block';
             setTimeout(function() {
                successMessage.style.display = 'none';
             }, 3000);
             
             if (!response.ok) {
                 console.error('Web3Forms submission failed for simple form');
             }
        })
        .catch(error => {
             // Same fallback logic on network error
             form.querySelector('.message-input').value = '';
             successMessage.style.display = 'block';
             setTimeout(function() {
                successMessage.style.display = 'none';
             }, 3000);
             console.error('Error submitting the simple form:', error);
        });
        return;
    }
    
});

function updateContentPadding() {
    const header = document.querySelector('.main-header');
    const content = document.querySelector('.content-container');
    const headerHeight = header.offsetHeight;
    content.style.paddingTop = `${headerHeight}px`;
}
document.addEventListener('DOMContentLoaded', updateContentPadding);
window.addEventListener('resize', updateContentPadding);
function toggleMenu() {
    const navButtons = document.getElementById('navButtons');
    navButtons.classList.toggle('show');
    setTimeout(updateContentPadding, 10);
}

// Full-screen Carousel Script (Header Slider)
function runCarouselScript() {
  const carouselSlide = document.querySelector('.carousel-slide');
  if (!carouselSlide) return;

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const images = document.querySelectorAll('.carousel-slide img');
  let counter = 0;
  let autoSlideInterval;

  const slideTo = (index) => {
    if (index < 0) {
      counter = images.length - 1;
    } else if (index >= images.length) {
      counter = 0;
    } else {
      counter = index;
    }

    const slideWidth = images[0].clientWidth;
    carouselSlide.style.transform = `translateX(${-slideWidth * counter}px)`;
  };

  const startAutoSlide = () => {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(() => {
      slideTo(counter + 1);
    }, 3000);
  };

  startAutoSlide();

  prevBtn.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    slideTo(counter - 1);
  });

  nextBtn.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    slideTo(counter + 1);
  });
}

// LANDMARK PROJECTS SLIDER Data
const projectData = [
    {
        title: "HOSPITALS & SCHOOLS",
        description: "RS Infra constructs state-of-the-art hospitals and schools to meet modern needs. The company focuses on building infrastructure that is both durable and efficient, contributing to quality healthcare and education for communities.",
        image: "image1.jpg",
        sectionKey: "hospitals" 
    },
    {
        title: "WATER PROJECTS",
        description: "We design and construct dams to ensure reliable water storage for communities. Reservoirs are built to maintain consistent water supply during dry periods.",
        image: "image2.jpg",
        sectionKey: "water" 
    },
    {
        title: "TRANSPORTATION",
        description: "We design and build modern road networks to connect cities and towns efficiently. Expressways are constructed to reduce travel time and improve safety for commuters.",
        image: "image6.jpg",
        sectionKey: "transportation" 
    },
    {
        title: "URBAN AREA AND INFRASTRUCTURE",
        description: "We design and build modern roads, flyovers, and bridges that improve city connectivity.Our projects include smart traffic management systems for smoother transportation.",
        image: "image7.jpg",
        sectionKey: "urban" 
    }
];

let slideIndex = 0; 
    function updateSlideContent(index) {
    const currentProject = projectData[index];
    const projectTitleEl = document.getElementById('projectTitle');
    const projectDescriptionEl = document.getElementById('projectDescription');
    const projectImageEl = document.getElementById('projectImage');
    const readMoreBtn = document.querySelector('.read-more-btn');

    if (!projectTitleEl || !projectImageEl || !readMoreBtn) return;

    projectImageEl.src = currentProject.image;
    projectImageEl.alt = currentProject.title; 

    projectTitleEl.textContent = currentProject.title;
    projectDescriptionEl.textContent = currentProject.description;
    
    readMoreBtn.onclick = function() {

        showContent(currentProject.sectionKey);
    };
}

function changeSlide(n) {
    slideIndex += n; 

    if (slideIndex >= projectData.length) {
        slideIndex = 0; 
    } 
    if (slideIndex < 0) {
        slideIndex = projectData.length - 1; 
    }
    
    updateSlideContent(slideIndex);
}

function initializeProjectSlider() {

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (nextBtn) {
        nextBtn.onclick = () => {
            changeSlide(1); 
        };
    }

    if (prevBtn) {
        prevBtn.onclick = () => {
            changeSlide(-1);
        };
    }

    updateSlideContent(slideIndex);
}

// Home Page Starting Images Slider (rs-banner)
const slides = document.querySelectorAll('.rs-slide-item');
const dots = document.querySelectorAll('.rs-dot');
const slideInterval = 4000;
let currentSlide = 0;
let autoSlideTimer; 

function showSlide(index) {
    if (index >= slides.length) {
        currentSlide = 0; 
    } else if (index < 0) {
        currentSlide = slides.length - 1; 
    } else {
        currentSlide = index;
    }

    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    if (slides[currentSlide] && dots[currentSlide]) {
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function startAutoSlide() {
    stopAutoSlide(); 
    autoSlideTimer = setInterval(nextSlide, slideInterval);
}

function stopAutoSlide() {
    clearInterval(autoSlideTimer);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        stopAutoSlide(); 
        
        const slideIndex = parseInt(dot.getAttribute('data-index'));
        showSlide(slideIndex);
        
        setTimeout(startAutoSlide, 5000);
    });
});

showSlide(currentSlide);
startAutoSlide();


// Moving Sector Carousel Script (for Home and Sectors pages)
function initializeMovingCarousel() {
    const track = document.querySelector('.scrolling-track');
    // NOTE: prevBtn and nextBtn might not exist if using getTransportationCarouselHtml(), but the functions below handle the potential null values.
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const items = document.querySelectorAll('.carousel-item');

    // The logic proceeds even if buttons are null, relying on auto-scrolling
    if (!track || items.length === 0) return;
    
    const totalItems = items.length;
    const scrollInterval = 4000;
    let currentIndex = 0;
    let autoScrollTimer;

    function getItemWidth() { 
        // Use the first item's dimensions if available
        return items.length > 0 ? items[0].offsetWidth + 20 : 0; 
    } 

    function moveTrack(isInstant = false) {
      const width = getItemWidth();
      const offset = currentIndex * width;
      track.style.transition = isInstant ? 'none' : 'transform 0.5s ease-in-out';
      track.style.transform = `translateX(-${offset}px)`;
    }

    function autoScroll() {
      currentIndex++;
      if (currentIndex >= totalItems) {
        currentIndex = 0;
        moveTrack(true); 
      } else {
        moveTrack();
      }
    }

    function startAutoSlide() {
      stopAutoSlide();
      autoScrollTimer = setInterval(autoScroll, scrollInterval);
    }

    function stopAutoSlide() {
      clearInterval(autoScrollTimer);
    }

    function manualMove(direction) {
      stopAutoSlide();
      if (direction === 'next') {
        currentIndex = (currentIndex + 1) % totalItems;
      } else if (direction === 'prev') {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
      }
      moveTrack();
      setTimeout(startAutoSlide, scrollInterval / 2);
    }
    
    // Remove previous listeners to avoid duplicates when showContent runs
    if (nextBtn) nextBtn.removeEventListener('click', () => manualMove('next'));
    if (prevBtn) prevBtn.removeEventListener('click', () => manualMove('prev'));
    track.removeEventListener('mouseenter', stopAutoSlide);
    track.removeEventListener('mouseleave', startAutoSlide);

    // Add new listeners (only add button listeners if buttons exist)
    if (nextBtn) nextBtn.addEventListener('click', () => manualMove('next'));
    if (prevBtn) prevBtn.addEventListener('click', () => manualMove('prev'));
    track.addEventListener('mouseenter', stopAutoSlide);
    track.addEventListener('mouseleave', startAutoScroll);
    window.addEventListener('resize', moveTrack);

    moveTrack();
    startAutoScroll();
}

// Initial script execution on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    updateContentPadding();
    setTimeout(initializeProjectSlider, 50); 
    // The moving carousel is initialized here for the 'home' page on load
    setTimeout(initializeMovingCarousel, 100);
});