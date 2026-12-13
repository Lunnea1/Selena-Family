// reunion archive seaction

(function () {
/* ============ ADD NEW REUNIONS HERE ============
   Copy a block, change the year. The card and dropdown option appear automatically.
   Years with no entry still show a card that says "Details coming soon". */
const START_YEAR = 1977;
const HERO_IMAGE = "";   // optional: "photos/hero.jpg"

const REUNIONS = {
  1977: { location:"Detroit, MI", Date:"1977", hotel:"Detroit Cadillac Hotel",
          photos:[] 
        },
  1978: { location:"Atlanta, GA", Date:"1978", hotel:"Atlanta Marriott",
     photos:[] 
},
  1979: { location:"Philadelphia, PA", Date:"1979", hotel:"Marriott Hotel", 
    photos:[] 
},
  1980: { location:"Miami, FL", Date:"1980", hotel:"Inter-Continental Hotel",
     photos:[] 
},
  1981: { location:"Chicago, IL", Date:"1981", hotel:"Marriott Hotel", 
    photos:[] 
},
  1982: { location:"Cleveland, OH", Date:"1982", hotel:"Bond Court Hotel", 
    photos:[] 
},
  1983: { location:"Washington, DC", Date:"1983", hotel:"Marriott Hotel", 
    photos:[] 
},
  1984: { location:"Macon, GA", Date:"1984", hotel:"Hilton Hotel", 
    photos:[] 
},
  1985: { location:"Kansas City, MO", Date:"1985", hotel:"Westin Hotel",  awards: [
 {
    award: "Nora McDowell Mobley Humanitarian Award",
    name: "Bennie Watson",
    photo: "noProfile.jpg"
  },
  {
    award: "Nelson & Fannie Watson, SR Social Justice Awards",
    name: "Hudie McDowell",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
  1986: { location:"Miami, FL", Date:"1986", hotel:"Marriott Hotel",  awards: [
  {
    award: "Nora McDowell Mobley Humanitarian Award",
    name: "Cleo Brown",
    photo: "noProfile.jpg"
  },
  {
    award: "John & Susie Shannon Outstanding Youth Award",
    name: "Raymell P Shannon",
    photo: "noProfile.jpg"
  },
  {
    award: "Herbert T Frazier Member of the Year Award",
    name: "James C Watson",
    photo: "noProfile.jpg"
  },
  {
    award: "Nelson & Fannie Watson, SR Social Justice Awards",
    name: "Benny Scott",
    photo: "noProfile.jpg"
  },
  {
    award: "Mattie Colvard Hill Vocational Achievement Award",
    name: "Sandra J Cameron",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
  1987: { location:"New York City, NY", Date:"1987", hotel:"Vista International",  awards: [
  {
    award: "Nora McDowell Mobley Humanitarian Award",
    name: "Laura Ann Watson",
    photo: "noProfile.jpg"
  },
  {
    award: "John & Susie Shannon Outstanding Youth Award",
    name: " Leslie B Holiday Jr",
    photo: "noProfile.jpg"
  },
  {
    award: "Herbert T Frazier Member of the Year Award",
    name: "Dorothy Kilgore",
    photo: "noProfile.jpg"
  },
  {
    award: "Nelson & Fannie Watson, SR Social Justice Awards",
    name: "Grady Watson",
    photo: "noProfile.jpg"
  },
  {
    award: "Mattie Colvard Hill Vocational Achievement Award",
    name: "Pauline (Mobley) Johnson",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
  1988: { location:"New Orleans, LA", Date:"1988", hotel:"InterContinental Hotel",  awards: [
  {
    award: "Nora McDowell Mobley Humanitarian Award",
    name: "Fannie A Watson",
    photo: "noProfile.jpg"
  },
   {
    award: "John & Susie Shannon Outstanding Youth Award",
    name: "Yolanda Watson",
    photo: "noProfile.jpg"
  },
 {
    award: "Herbert T Frazier Member of the Year Award",
    name: "Fannie Hale",
    photo: "noProfile.jpg"
  },
 {
    award: "Nelson & Fannie Watson, SR Social Justice Awards",
    name: "Leon Goodrum",
    photo: "noProfile.jpg"
  },
 {
    award: "Mattie Colvard Hill Vocational Achievement Award",
    name: "Deborah Jelks",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
  1989: { location:"Cincinnati, OH", Date:"1989", hotel:"Hyatt Regency Hotel",  awards: [
  {
    award: "Nora McDowell Mobley Humanitarian Award",
    name: "Roxie Shannon",
    photo: "noProfile.jpg"
  },
  {
    award: "John & Susie Shannon Outstanding Youth Award",
    name: "Melanie Mann",
    photo: "noProfile.jpg"
  },
  {
    award: "James Mobley Sr Presidential Award",
    name: "DC Waycross",
    photo: "noProfile.jpg"
  },
  {
    award: "Herbert T Frazier Member of the Year Award",
    name: "Azaline Little",
    photo: "noProfile.jpg"
  },
  {
    award: "Nelson & Fannie Watson, SR Social Justice Awards",
    name: "Minister Donald Ford",
    photo: "noProfile.jpg"
  },
  {
    award: "Mattie Colvard Hill Vocational Achievement Award",
    name: "Ken Watson",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
  1990: { location:"Las Vegas, NV", Date:"1990", hotel:"Rivera Hotel",  awards: [
        {
            award: "Nora McDowell Mobley Humanitarian Award",
            name: "Miranda Pope",
            photo: "noProfile.jpg"
        },
        {
            award: "John & Susie Shannon Outstanding Youth Award",
            name: "Catrina McKay",
            photo: "noProfile.jpg"
        },
        {
            award: "Herbert T. Frazier Member of the Year Award",
            name: "Susie Rome",
            photo: "noProfile.jpg"
        },
        {
            award: "Mattie Colvard Hill Vocational Achievement Award",
            name: "Fred Watson",
            photo: "noProfile.jpg"
        },
        {
            award: "Family Excellence Award",
            name: "Beverly Coker",
            photo: "noProfile.jpg"
        }
    ], photos:[] },
    1991: { location:"Atlanta, GA", Date:"1991", hotel:"Marriott Marquis Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Dora Mae Gordon",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Ngina Rome",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Aquilla Driskell",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Mattie Wooten",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
  1992: { location:"Philadelphia, PA", Date:"1992", hotel:"Hiton Hotel",  awards: [
  {
    award: "Nora McDowell Mobley Humanitarian Award",
    name: "Bernice Duncan",
    photo: "noProfile.jpg"
  },
    {
    award: "John & Susie Shannon Outstanding Youth Award",
    name: "Nydia S Murray",
    photo: "noProfile.jpg"
  },
    {
    award: "James Mobley Sr Presidential Award",
    name: "W Wilson Goode",
    photo: "noProfile.jpg"
  },
  {
    award: "Herbert T Frazier Member of the Year Award",
    name: "Thomas Johnson",
    photo: "noProfile.jpg"
  },
  {
    award: "Nelson & Fannie Watson, SR Social Justice Awards",
    name: "Rufus Colvard",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
    1993: { location:"Dallas, TX", Date:"1993", hotel:"Westin Galleria Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Lucille Mobley",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Tamera Thomas",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Lula Mae Lockett",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Shirley Boynton",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: "Bennie L Driskell",
      photo: "noProfile.jpg"
    }
  ], photos:[] 
},

    1994: { location:"Chicago, IL", Date:"1994", hotel:"Fairmont Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Bobbie Bohler",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Nelson Watson III",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Linda K Estes",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Leroy McDowell",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: "Horna Mae Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Ernest Bernard",
      photo: "noProfile.jpg"
    }
  ], photos:[] 
},

    1995: { location:"Virginia Beach, VA", Date:"1995", hotel:"Holiday Inn Exec. Ct.",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Cynthia Anderson",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: "Marvin Alex Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Kathryn Ellis",
      photo: "noProfile.jpg"
    }
    ], photos:[] 
},
    1996: { location:"Memphis, TN", Date:"1996", hotel:"Marriott Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Rudene Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Marvin P Williams",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Marcell T Murray",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Johnnie R Haynie",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: " Curtis L Thomas Jr",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Michael Coker",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    1997: { location:"Detroit, MI", Date:"1997", hotel:"Westin Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Jennette Shannon Smith",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Antrone N Bohler",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Cory D Boynton",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Jeannine Lanise Mason",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Fannie Mae West",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Carmen Watson Wright",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    1998: { location:"Los Angeles, CA", Date:"1998", hotel:"Marriott Lax Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "L.M. Edwards",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Kimyana C Robinson",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Ruby Lee Lane ",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Yvonne Watson-McGhee",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: "Mossie Francis",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Sheila Yvonne Lee",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},   
    1999: { location:"Washington, DC", Date:"1999", hotel:"Doubletree Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Sara Lou Johnson",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Adrienne Church",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Betty Vivins-Sanders",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Patsy McKissick",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: "Frank Cameron",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2000: { location:"Savannah, GA", Date:"2000", hotel:"Hyatt Regency Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Annette S Thomas",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Kevin williams",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Thelma Henry",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Joseph S Boynton",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, SR Social Justice Awards",
      name: "Lizzie Green Watson",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2001: { location:"Kansas City, MO", Date:"2001", hotel:"Hyatt Regency Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Charlie McDowell",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Antrone N Bohler",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Ruth Richardson Watson",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2002: { location:"New Orléans, LA", Date:"2002", hotel:"Inter-Continental Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Mary L Sanders",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "James Mobley Sr",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Cynthia Watson Smith",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2003: { location:"Las Vegas, NV", Date:"2003", hotel:"Circus Circus Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Mary Radcliff Dewberry",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Frederick Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley Sr Presidential Award",
      name: "Jearlean Carey",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T Frazier Member of the Year Award",
      name: "Bergeron Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Ed Charles Sr",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2004: { location:"Miami, FL", Date:"2004", hotel:"Inter-Continental Hotel",  awards: [
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "LaKeisha Harden",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Mildred White",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Kenneth J. Watson II",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Rudy Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, Sr. Social Justice Award",
      name: "Mattie M. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Mickey McGruder",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2005: { location:"Cleveland, OH", Date:"2005", hotel:"Renaissance Cleveland Hotel",  awards: [
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Leroy Crosby",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Laura Williams",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Minister Callie Compton",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, Sr. Social Justice Award",
      name: "Dorothy L. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Alexis Y. Hardy",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Marcus Tanner",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "William S. Holmes",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2006: { location:"Nashville, TN", Date:"2006", hotel:"Sheraton Downtown Hotel",  awards: [
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Marcellus Humbert",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Gwendolyn Ann (Watson) Williams",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Melissa Champs",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Robert L. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Jeannette Flowers",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "James L. Shannon",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Boretta (watson) Hasegawa",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
      2007: { location:"Atlanta, GA", Date:"2007", hotel:"Hilton Atlanta Airport Hotel",  awards: [
    {
      award: "Nelson & Fannie Watson, Sr. Social Justice Award",
      name: "Lucille Holmes",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Betty J. Tanner",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Steven A. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Mary (Shannon) Willis",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Charletta D. Bohler",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2008: { location:"Jacksonville, FL", Date:"2008", hotel:"Hyatt Regency Jacksonville Riverfront",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Roxie S. Simpson",
      photo: "noProfile.jpg"
    },
    {
      award: "James & Pecolia Stewart GPS Caregiver Award",
      name: "Annie Nell Stewart McCray",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Robert A. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, Sr. Social Justice Award",
      name: "Lee A. Watson",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2009: { location:"King of Prussia, PA", Date:"2009", hotel:"Radisson Valley Forge Hotel",  awards: [
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Donna J. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "Nelson & Fannie Watson, Sr. Social Justice Award",
      name: "Georgia M. Grier",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Cherylann M. Morgan",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Dr. Shirlee Drayton-Brooks",
      photo: "noProfile.jpg"
    },
    {
      award: "James & Pecolia Stewart GPS Caregiver Award",
      name: "Cathie M. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Olepia L. Shannon",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Michael West",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2010: { location:"Rosemont, IL", Date:"2010", hotel:"Hyatt Regency O'Hare Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Minister Eric D. Boynton",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Kenny Bey-Brown",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Lloyd A. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James & Pecolia Stewart GPS Caregiver Award",
      name: "Terry Muhammad",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Honorable Mention Award",
      name: "Marcus Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Eddie R. Stewart",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2011: { location:"Birmingham, AL", Date:"2011", hotel:"Hilton Birmingham Hotel",  awards: [
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Annie P. Holiday",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Shunta' B. Merritt",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Lena Jones",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2012: { location:"Baltimore, MD", Date:"2012", hotel:"Tremont Plaza Hotel",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Kenny Shannon",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Malcolm A. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James & Pecolia Stewart GPS Caregiver Award",
      name: "Ophelia K. Monroe",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Minnie M. Coooper",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Arthur B. Shannon",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2013: { location:"Savannah, GA", Date:"2013", hotel:"Savannah Marriott Riverfront",  awards: [
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Joe S. Shannon",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Kristoher D. Coker",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Perry Dewberry",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2014: { location:"Kansas City, MO", Date:"2014", hotel:"Kansas City Marriott",  awards: [
    {
      award: "James & Pecolia Stewart GPS Caregiver Award",
      name: "Willie J. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Rasheena White",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Deborah Newton",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Victor McDowell",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Wesley Lee",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2015: { location:"Grapevine, TX", Date:"2015", hotel:"Hilton DFW Lakes Conference Center",  awards: [
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Javier(Jay) Shannon",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Charese H. Thomas",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Nelson Watson Jr.",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2016: { location:"Charlotte, NC", Date:"2016", hotel:"Hilton Hotel",  awards: [
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Naya Patterson",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Stella Washinton",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Alex Lane",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2017: { location:"New Orleans, LA", Date:"2017", hotel:"Holiday Inn Superdome",  awards: [
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Damon S. Holmes",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Latruce J. Bradshaw",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Chikara H. Thomas",
      photo: "noProfile.jpg"
    },
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Laurie A. Johnson",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
},
    2018: { location:"Westminister, CO", Date:"2018", hotel:"Denver Westminister Marriott",  awards: [
    {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Beatrice Lee",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Jordan W. Leen",
      photo: "noProfile.jpg"
    },
    ], 
    photos:[ "2018pic1.png", "2018pic2.png" ] 
  },
    2019: { location:"Atlanta, GA", Date:"2019", hotel:"Hilton Atlanta Hotel",  awards: [
    {
      award: "Edwin Charles Sr. Athlete of the Year Award",
      name: "Samantha Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James & Pecolia Stewart GPS Caregiver Award",
      name: "Anthony Lee Sr.",
      photo: "noProfile.jpg"
    },
    {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Darius Moss Jr.",
      photo: "noProfile.jpg"
    },
    {
      award: "Herbert T. Frazier Member of the Year Award",
      name: "Jesse L. Watson",
      photo: "noProfile.jpg"
    },
    {
      award: "James Mobley, Sr. Presidential Award",
      name: "Dimple M. Merritt",
      photo: "noProfile.jpg"
    },
    {
      award: "Mattie Colvard Hill Vocational Achievement Award",
      name: "Yoshida Shannon",
      photo: "noProfile.jpg"
    },
    ], photos:[] 
  },
    2021: { location:"Virtual Reunion", Date:"2021", hotel:"Virtual",  awards: [
  {
      award: "Nora McDowell Mobley Humanitarian Award",
      name: "Angela Watson",
      photo: "noProfile.jpg"
  },
  ], photos:[] 
},
    2022: { location:"Virtual Reunion", Date:"2022", hotel:"Virtual",  awards: [
  {
      award: "James Mobley, Sr. Presidential Award",
      name: "Bishop and Pastor Wellington",
      photo: "noProfile.jpg"
  },
  {
    award: "Edwin Charles Sr. Athlete of the Year Award",
    name: "Cameron Murray",
    photo: "noProfile.jpg"
  },
  {
    award: "James & Pecolia Stewart GPS Caregiver Award",
    name: "Janice Johnson",
    photo: "noProfile.jpg"
  },
  {
    award: "John & Susie Shannon Outstanding Youth Award",
    name: "Bryce Warren",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
    2023: { location:"Washington, DC", Date:"2023", hotel:"Grand Hyatt Washington",  awards: [
  {
      award: "John & Susie Shannon Outstanding Youth Award",
      name: "Donovan Dewberry",
      photo: "noProfile.jpg"
  },
  {
    award: "James & Pecolia Stewart GPS Caregiver Award",
    name: "Cheree Lee",
    photo: "noProfile.jpg"
  },
  {
    award: "Edwin Charles Sr. Athlete of the Year Award",
    name: "NaJae Patterson",
    photo: "noProfile.jpg"
  },
  ], photos:[] 
},
  2024: { location:"Charleston, SC", Date:"2024", hotel:"Crowne Plaza Charleston Airport",  awards: [
    {
        award: "Award Name",
        name: "Name",
        photo: "noProfile.jpg"
    },
  ], photos:[] 
},
  2025: { location:"Houston, TX", Date:"2025", hotel:"Houston Marriott West Loop",  awards: [
        {
            award: "Mattie Colvard Hill Vocational Achievement Award",
            name: "Simone Spencer",
            photo: "noProfile.jpg"
        },
        {
            award: "Nora McDowell Mobley Humanitarian Award",
            name: "Hashondra Smith",
            photo: "noProfile.jpg"
        },
        {
            award: "James & Pecolia Stewart GPS Caregiver Award",
            name: "Cheryl Butcher",
            photo: "noProfile.jpg"
        },
        {
            award: "Edwin Charles Sr. Athlete of the Year Award",
            name: "Chandler Simpson",
            photo: "noProfile.jpg"
        },
    ], photos:["2025pic1.png"] 
  },
  2026: { location:"St. Louis, MO", Date:"2026", hotel:"Hilton St. Louis at the Ballpark",  awards: [
        {
            award: "John & Susie Shannon Outstanding Youth Award",
            name: "Selena Spencer",
            photo: "2026awardSelena.png"
        },
    ], 
    photos:["2026pic1.jpg", "2026pic2.jpg", "2026pic3.png"] 
  }
};
/* ================================================ */

const $ = id => document.getElementById(id);
const page = $("rv-page"), grid = $("rv-grid"), select = $("rv-year-select"), modal = $("rv-modal"), zoom = $("rv-zoom");
if (HERO_IMAGE) page.style.setProperty("--rv-hero-img", `url("${HERO_IMAGE}")`);

// keep the sticky year bar below your site header if that header is fixed/sticky
const hdr = $("site-header");
function setTop() {
  const p = hdr && getComputedStyle(hdr).position;
  page.style.setProperty("--rv-top", (p === "fixed" || p === "sticky" ? hdr.offsetHeight : 0) + "px");
}
setTop(); addEventListener("resize", setTop); addEventListener("load", setTop);

const latest = Math.max(new Date().getFullYear(), ...Object.keys(REUNIONS).map(Number));
const pin = '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>';

for (let y = latest; y >= START_YEAR; y--) {          // newest first
  select.add(new Option(y, y));
  const r = REUNIONS[y], card = document.createElement("button");
  card.type = "button"; card.id = "rv-y" + y; card.className = "rv-card" + (r ? "" : " rv-soon");
  card.setAttribute("aria-label", y + " reunion details");
  const first = r && r.photos && r.photos[0];
  card.innerHTML = `<div class="rv-thumb"><span class="rv-badge">${y}</span>${first ? `<img src="${typeof first === "string" ? first : first.src}" alt="" loading="lazy">` : "Photos coming soon"}</div>
    <div class="rv-meta">${pin}<span>${r ? r.location : "Details coming soon"}</span></div>`;
  card.addEventListener("click", () => openYear(y));
  grid.appendChild(card);
}

select.addEventListener("change", () => {
  if (!select.value) return;
  const card = $("rv-y" + select.value);
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  card.classList.remove("rv-flash"); void card.offsetWidth; card.classList.add("rv-flash");
  card.focus({ preventScroll: true });
});

function openYear(y) {
  const r = REUNIONS[y] || {};

  $("rv-m-year").textContent = y;
  $("rv-m-loc").textContent = r.location || "Details coming soon";
  $("rv-m-date").textContent = r.Date || "Details coming soon";
  $("rv-m-hotel").textContent = r.hotel || "Details coming soon";

  // Multiple Award Winners
  const awardsSection = $("rv-awards-section");
  const awardsGrid = $("rv-awards-grid");

  awardsGrid.replaceChildren();

  const awards = r.awards || [];

  awardsSection.hidden = awards.length === 0;

  awards.forEach((award) => {
    const card = document.createElement("div");
    card.className = "rv-award-card";

    const awardTitle = document.createElement("h4");
    awardTitle.textContent = award.award;

    const photo = document.createElement("img");
    photo.className = "rv-winner-photo";
    photo.src = award.photo || "photos/noProfile.jpg";
    photo.alt = award.name || "Award winner";

    const winnerName = document.createElement("strong");
    winnerName.textContent = award.name || "Winner name";

    card.append(awardTitle, photo, winnerName);
    awardsGrid.appendChild(card);
  });

  
  const box = $("rv-m-photos"); box.textContent = "";
  if (r.photos && r.photos.length) {
    box.className = "rv-photos";
    r.photos.forEach(p => {
      const f = document.createElement("figure"), img = document.createElement("img");
      img.src = typeof p === "string" ? p : p.src;
      img.loading = "lazy";
      img.alt = p.caption || y + " reunion photo";
      img.onclick = () => {
        const z = zoom.querySelector("img"); 
        z.src = img.src; 
        z.alt = img.alt; 
        zoom.showModal(); 
      };
      f.appendChild(img);
      if (p.caption) { const c = document.createElement("figcaption"); c.textContent = p.caption; f.appendChild(c); }
      box.appendChild(f);
    });
  } else { box.className = "rv-none"; box.textContent = "No photos have been added for this year yet."; }
  modal.showModal(); modal.scrollTop = 0;
}
modal.querySelector(".rv-close").onclick = () => modal.close();
[modal, zoom].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));
})();
