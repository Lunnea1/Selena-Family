'use strict';

// ==============================
// MOBILE NAVIGATION
// ==============================
(() => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks   = document.getElementById('nav-links');
  if (!menuToggle || !navLinks) return;

  function closeMenu() {
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }

  menuToggle.addEventListener('click', () => {
    const opened = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
  });

  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
})();


// ==============================
// SOCIAL MEDIA LINKS
// ==============================
(() => {
  const links = {
    instagram: 'https://www.instagram.com/gps_inc?jplx=MTFvMWE3M3VtMmM1Ng%3D%3D',
    facebook:  'https://www.facebook.com/groups/256993487669403',
    dna:       'https://www.23andme.com/'
  };

  document.querySelectorAll('#family-connect [data-family-link]').forEach(card => {
    const url = links[card.dataset.familyLink];
    if (url) card.href = url;
  });
})();


// ==============================
// NATIONAL BOARD MEMBERS
// EDIT BOARD MEMBERS HERE
// ==============================
(() => {
  const TEAM_MEMBERS = [
    { name: "Talona Humbert",   title: "President",      photo: "noProfile.jpg" },
    { name: "Rhonda Blout",     title: "Vice President", photo: "noProfile.jpg" },
    { name: "Charles Miller",   title: "unknown",        photo: "board1.png" },
    { name: "Qiyamah El-Bari",  title: "unknown",        photo: "board2.png" },
    { name: "Frederick Watson", title: "unknown",        photo: "board3.png" },
    { name: "Marvin Watson",    title: "unknown",        photo: "noProfile.jpg" },
    { name: "Raymell Shannon",  title: "unknown",        photo: "noProfile.jpg" },
    { name: "Susie Rome",       title: "unknown",        photo: "noProfile.jpg" },
    { name: "Terry Muhammad",   title: "unknown",        photo: "noProfile.jpg" }
  ];

  const grid = document.getElementById('national-board-grid');
  if (!grid) return;   // not on this page

  const initials = name =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');

  if (!TEAM_MEMBERS.length) {
    const empty = document.createElement('p');
    empty.className = 'board-empty';
    empty.textContent = 'Board member information coming soon.';
    grid.append(empty);
    return;
  }

  for (const member of TEAM_MEMBERS) {
    const article = document.createElement('article');
    article.className = 'board-member';

    const circle = document.createElement('div');
    circle.className = 'board-photo';

    const fallback = () => {
      circle.replaceChildren(document.createTextNode(initials(member.name || 'Member')));
    };

    if (member.photo) {
      const image = document.createElement('img');
      image.src = member.photo;
      image.alt = `Portrait of ${member.name}`;
      image.loading = 'lazy';
      image.addEventListener('error', fallback, { once: true });
      circle.append(image);
    } else {
      fallback();
    }

    const name = document.createElement('h3');
    name.className = 'board-name';
    name.textContent = member.name || 'Member Name';

    const title = document.createElement('p');
    title.className = 'board-title';
    title.textContent = member.title || 'Board Member';

    article.append(circle, name, title);
    grid.append(article);
  }
})();


// ==============================
// CONTACT POPUP (home page)
// ==============================
(() => {
  const modal      = document.getElementById('contactModal');
  const openBtn    = document.getElementById('openContact');
  const closeBtn   = document.getElementById('closeContact');
  const form       = document.getElementById('contactForm');
  const formScreen = document.getElementById('formScreen');
  const sentScreen = document.getElementById('sentScreen');
  const submitBtn  = document.getElementById('submitBtn');
  const formError  = document.getElementById('formError');

  if (!modal || !openBtn || !closeBtn || !form) return;   // not on this page

  function resetModal() {
    form.reset();
    formScreen.hidden = false;
    sentScreen.hidden = true;
    formError.hidden = true;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Form';
  }

  openBtn.addEventListener('click', () => modal.showModal());
  closeBtn.addEventListener('click', () => modal.close());

  // Clicking the dimmed backdrop closes it
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.close();
  });

  // Reset after closing so it's fresh next time
  modal.addEventListener('close', resetModal);

  form.addEventListener('submit', async e => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formError.hidden = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      const data = await res.json();

      if (data.success) {
        formScreen.hidden = true;
        sentScreen.hidden = false;
      } else {
        throw new Error(data.message || 'Submit failed');
      }
    } catch (err) {
      formError.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Form';
    }
  });
})();


/* ==========================================
   1. APPLICATION LINK
========================================== */
/*
   Only enter your application link ONE time.
   Every state's application button will use this link.
*/

const APPLICATION_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSeEULTNKO8IkEPhGynksZMV9-uI3znnryKs13l77b59dotvpQ/viewform";

/* ==========================================
   2. STATE REPRESENTATIVE INFORMATION
========================================== */

/*
   Only add states that have representatives.
   States not listed here automatically display
   "Representative Coming Soon."
   You only need:
   name, role, photo, and bio.
*/

const stateRepresentatives = {

  "Ohio": {
    name: "Selena Spencer",
    photo: "2026awardSelena.png",
    bio: "Contact Information: selena.spencer@protonmail.com"
  },
};

/* ==========================================
   3. STATE MAP INFORMATION
========================================== */

/*
   These are the FIPS codes for the 48 contiguous states.
   Alaska, Hawaii, and all territories are excluded.
*/
const contiguousStateIds = new Set([

  "01","04","05","06","08","09","10","12",
  "13","16","17","18","19","20","21","22",
  "23","24","25","26","27","28","29","30",
  "31","32","33","34","35","36","37","38",
  "39","40","41","42","44","45","46","47",
  "48","49","50","51","53","54","55","56"

]);


const stateNamesById = {

  "01":"Alabama",
  "04":"Arizona",
  "05":"Arkansas",
  "06":"California",
  "08":"Colorado",
  "09":"Connecticut",
  "10":"Delaware",
  "12":"Florida",
  "13":"Georgia",
  "16":"Idaho",
  "17":"Illinois",
  "18":"Indiana",
  "19":"Iowa",
  "20":"Kansas",
  "21":"Kentucky",
  "22":"Louisiana",
  "23":"Maine",
  "24":"Maryland",
  "25":"Massachusetts",
  "26":"Michigan",
  "27":"Minnesota",
  "28":"Mississippi",
  "29":"Missouri",
  "30":"Montana",
  "31":"Nebraska",
  "32":"Nevada",
  "33":"New Hampshire",
  "34":"New Jersey",
  "35":"New Mexico",
  "36":"New York",
  "37":"North Carolina",
  "38":"North Dakota",
  "39":"Ohio",
  "40":"Oklahoma",
  "41":"Oregon",
  "42":"Pennsylvania",
  "44":"Rhode Island",
  "45":"South Carolina",
  "46":"South Dakota",
  "47":"Tennessee",
  "48":"Texas",
  "49":"Utah",
  "50":"Vermont",
  "51":"Virginia",
  "53":"Washington",
  "54":"West Virginia",
  "55":"Wisconsin",
  "56":"Wyoming"

};

/* ==========================================
   4. MAP SETUP
========================================== */
const svg = d3.select("#us-map");
const layer = svg.select("#map-layer");
const width = 960;
const height = 610;
const projection = d3.geoAlbersUsa()
  .translate([width / 2, height / 2])
  .scale(1150);
const path = d3.geoPath(projection);
let selectedStateElement = null;

/* ==========================================
   5. ZOOM AND DRAG
========================================== */
const zoom = d3.zoom()
  .scaleExtent([1, 8])
  .on("zoom", function(event) {
    layer.attr("transform", event.transform);

  });

/* Enable mouse and finger dragging */
svg.call(zoom);
/* Disable double-click zoom */
svg.on("dblclick.zoom", null);


/* Zoom IN */
document.getElementById("zoom-in")
  .addEventListener("click", function() {
    svg.transition()
      .duration(220)
      .call(zoom.scaleBy, 1.35);
  });

/* Zoom OUT */
document.getElementById("zoom-out")
  .addEventListener("click", function() {
    svg.transition()
      .duration(220)
      .call(zoom.scaleBy, 1 / 1.35);
  });

/* RESET MAP */
document.getElementById("zoom-reset")
  .addEventListener("click", function() {
    svg.transition()
      .duration(250)
      .call(zoom.transform, d3.zoomIdentity);
  });

/* ==========================================
   6. DISPLAY REPRESENTATIVE INFORMATION
========================================== */
function showRepresentative(stateName, element) {
  /*
     Find the selected state's representative.
     If no information exists, display a placeholder.
  */
  const rep = stateRepresentatives[stateName] || {
    name: "Representative Coming Soon",
    role: "State Representative",
    photo: "",
    bio: `We are looking for a state representative for ${stateName}.`
  };

  /* Highlight selected state */
  if (selectedStateElement) {
    selectedStateElement.classList.remove("selected");
  }
  selectedStateElement = element;
  element.classList.add("selected");

  /* Update state name */
  document.getElementById("rep-state").textContent = stateName;

  /* Show representative panel */
  const repPanel = document.getElementById("rep-panel");

  if (repPanel) {
      repPanel.hidden = false;
      repPanel.style.display = "block";
  }

    /* Update representative information */
    const details = document.getElementById("rep-details");
    details.replaceChildren();

    /* Representative photo */
    if (rep.photo) {
      const photo = document.createElement("img");
      photo.className = "rep-photo";
      photo.src = rep.photo;
      photo.alt = rep.name + " photo";
      photo.loading = "lazy";
      photo.onerror = function() {
        photo.remove();
      };
      details.appendChild(photo);
    }

    /* Representative name */
    const name = document.createElement("h3");
    name.className = "rep-name";
    name.textContent = rep.name;
    details.appendChild(name);

    /* Representative role */
    const role = document.createElement("p");
    role.className = "rep-role";
    role.textContent = rep.role;
    details.appendChild(role);

    /* Representative biography */
    const bio = document.createElement("p");
    bio.className = "rep-bio";
    bio.textContent = rep.bio;
    details.appendChild(bio);

/* Application button */
  const apply = document.createElement("a");

  apply.className = "apply-button";
  apply.href = APPLICATION_LINK;
  apply.textContent = "Apply to Become a State Representative";
  apply.target = "_blank";
  apply.rel = "noopener noreferrer";

  /* Force button visibility */
  apply.style.display = "inline-block";
  apply.style.visibility = "visible";
  apply.style.opacity = "1";
  apply.style.backgroundColor = "#006341";
  apply.style.color = "#ffffff";
  apply.style.padding = "14px 20px";
  apply.style.marginTop = "20px";
  apply.style.borderRadius = "6px";
  apply.style.textDecoration = "none";
  apply.style.fontWeight = "bold";
  apply.style.position = "relative";
  apply.style.zIndex = "10";

  details.appendChild(apply);

  console.log("APPLICATION BUTTON ADDED:", apply);
}


/* ==========================================
   7. LOAD THE UNITED STATES MAP
========================================== */

async function loadMap() {
  try {
    /*
       Retrieve the U.S. state map data.
    */
    const us = await d3.json(
      "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json"
    );

    /*
       Get individual state shapes.
       Filter out Alaska, Hawaii, and territories.
    */
    const states = topojson.feature(
      us,
      us.objects.states
    ).features.filter(function(state) {
      return contiguousStateIds.has(
        String(state.id).padStart(2, "0")
      );
    });

    if (states.length !== 48) {
      throw new Error("Unable to load all 48 states.");
    }

    /*
       Draw each state on the map.
    */

    const statePaths = layer.selectAll("path")
      .data(states)
      .join("path")
      .attr("class", "state")
      .attr("d", path)
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function(state) {
        return stateNamesById[
          String(state.id).padStart(2, "0")
        ];
      });

    /*
       Display state name when hovering.
    */

    statePaths.append("title")
      .text(function(state) {
        return stateNamesById[
          String(state.id).padStart(2, "0")
        ];
      });

    /*
       Click to display representative information.
    */
    statePaths
      .on("click", function(event, state) {
        event.stopPropagation();
        const stateName = stateNamesById[
          String(state.id).padStart(2, "0")
        ];
        showRepresentative(stateName, this);
      })
      /*
         Keyboard accessibility.
      */
      .on("keydown", function(event, state) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          const stateName = stateNamesById[
            String(state.id).padStart(2, "0")
          ];
          showRepresentative(stateName, this);
        }
      });
  }

  catch(error) {
   console.error("Map loading error:", error);
    document.getElementById("us-map").hidden = true;
    document.getElementById("map-error").hidden = false;
  }
}

/* ==========================================
   8. START MAP
========================================== */

loadMap();