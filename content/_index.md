---
title: Daniel Seymour
enableToc: false
---

<style>
ul {
    padding-left: 0;
    list-style-position: inside;
}
.about-section {
    display: block;
}
.image-container {
    float: right;
    width: 450px;
    max-width: 60%;
    margin-left: 2rem;
    margin-bottom: 2rem;
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    cursor: pointer;
}
.image-container p {
    margin: 0 !important;
    padding: 0 !important;
    line-height: 0;
}
.image-container img {
    position: relative;
    z-index: 2;
}
.caption-overlay {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--light);
    color: var(--dark);
    padding: 10px;
    text-align: center;
    font-size: 0.85rem;
    line-height: 1.4;
    border: 2px solid var(--dark);
    border-top: none;
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
    z-index: 1;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    opacity: 0;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease;
    transform: translateY(-100%);
}
/* Desktop: caption on hover (mouse devices only) */
@media (hover: hover) and (pointer: fine) {
    .image-container:hover .caption-overlay {
        opacity: 1;
        transform: translateY(-2px);
    }
}
/* Tap-to-toggle caption (all devices) */
.image-container.caption-active .caption-overlay {
    opacity: 1;
    transform: translateY(-2px);
}
.caption-overlay a {
    color: var(--dark) !important;
    text-decoration: underline;
    font-weight: bold;
}
/* Tablet: narrower image for better text flow */
@media (max-width: 900px) and (min-width: 601px) {
    .image-container {
        width: 280px;
        max-width: 40%;
        margin-left: 1.5rem;
    }
}
/* Phone: stacked layout — text first, then image */
@media (max-width: 600px) {
    .about-section {
        display: flex;
        flex-direction: column;
    }
    .about-text {
        order: 1;
    }
    .image-container {
        order: 2;
        float: none;
        width: 100%;
        max-width: 100%;
        margin: 1rem 0 1.5rem;
    }
}
</style>

<div class="about-section">
<div class="image-container" onclick="this.classList.toggle('caption-active')">
    <img src="/photo.jpg" alt="Daniel Seymour" style="width: 100%; display: block; border-radius: 4px;" />
    <div class="caption-overlay">
        Emerging from an IRS outpost in New Jersey.
    </div>
</div>
<div class="about-text">

<h3>About me</h3>

<p>Hi, my name is Daniel. Welcome to my website!

I'm a master's student at the University of Pennsylvania studying Computer Science as a Thouron Scholar.</p>

<p>I previously studied Econometrics and Mathematical Economics at the London School of Economics (LSE). Along the way, I also studied some of LSE's very specific brand of philosophy (decision theory, logic, philosophy of time). I grew up in the South West of England.</p>

</div>
</div>

<h3>Projects</h3>

<ul>
<li><a href="https://bookclub-showcase.dj-seymour.workers.dev" target="_blank" rel="noopener noreferrer">Bookclub website</a> made for friends</li>
<li><a href="https://www.protopiagroup.org" target="_blank" rel="noopener noreferrer">Protopia</a>, a student think tank I co-founded focused on researching growth and innovation in the UK</li>
</ul>

<!--
<h3>Academic</h3>

<ul>
<li><a href="https://drive.google.com/file/d/1n2c4OXm6iQ1VmHytktzI5GnK_xJxNX8o/view?usp=sharing" target="_blank" rel="noopener noreferrer">The Price of Watt: An Investigation of Market Power in the Australian Electricity Balancing Market</a> (<a href="https://github.com/daniel-seymour/EC331-Thesis-Data" target="_blank" rel="noopener noreferrer">Code</a>)</li>
<li><a href="https://drive.google.com/file/d/1DVJlkyY1GSEv2YhyaGx8zBj-zK1CccVg/view" target="_blank" rel="noopener noreferrer">The Relationship Between Business Dynamism and Productivity Growth in the United States</a> (<a href="https://github.com/daniel-seymour/EC334-Summative" target="_blank" rel="noopener noreferrer">Code</a>)</li>
<li><a href="https://drive.google.com/file/d/1Us0UxpKk6Kx-kwFMp7iuO4oJg2QlqUZO/view?usp=sharing" target="_blank" rel="noopener noreferrer">Evaluate McTaggart's Argument for the Unreality of Time</a></li>
</ul>
-->

<h3>Other</h3>

<ul>
<li><a href="/beowulf/">Beowulf: comparing translations of the first 25 lines</a></li>
<li>A little <a href="https://www.icloud.com/shortcuts/bfddd52a579b4def860e92f4e32b93a9" target="_blank" rel="noopener noreferrer">Apple Shortcut</a> to randomise <a href="https://selvaradov.net/hotseat-questions/" target="_blank" rel="noopener noreferrer">Rohan’s questions for getting to know people</a></li>
</ul>

<h3>Contact</h3>

<ul>
<li>Email: <a href="mailto:hello@danielseymour.co">hello@danielseymour.co</a></li>
<li><a href="https://www.linkedin.com/in/daniel-seymour1/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
<li><a href="https://github.com/daniel-seymour" target="_blank" rel="noopener noreferrer">GitHub</a></li>
<li><a href="https://www.goodreads.com/user/show/26856901-daniel" target="_blank" rel="noopener noreferrer">Goodreads</a></li>
</ul>
