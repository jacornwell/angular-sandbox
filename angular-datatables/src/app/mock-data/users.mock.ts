export interface User {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  office: string;
  salary: number;
  active: boolean;
};

export const mockUsers: User[] = [
  { id: "UID001", firstName: "Tiger", lastName: "Nixon", position: "System Architect", office: "Edinburgh", salary: 320800, active: true },
  { id: "UID002", firstName: "Garrett", lastName: "Winters", position: "Accountant", office: "Tokyo", salary: 170750, active: true },
  { id: "UID003", firstName: "Ashton", lastName: "Cox", position: "Junior Technical Author", office: "San Francisco", salary: 86000, active: true },
  { id: "UID004", firstName: "Cedric", lastName: "Kelly", position: "Senior Javascript Developer", office: "Edinburgh", salary: 433060, active: true },
  { id: "UID005", firstName: "Airi", lastName: "Satou", position: "Accountant", office: "Tokyo", salary: 162700, active: true },
  { id: "UID006", firstName: "Brielle", lastName: "Williamson", position: "Integration Specialist", office: "New York", salary: 372000, active: false },
  { id: "UID007", firstName: "Herrod", lastName: "Chandler", position: "Sales Assistant", office: "San Francisco", salary: 137500, active: true },
  { id: "UID008", firstName: "Rhona", lastName: "Davidson", position: "Integration Specialist", office: "Tokyo", salary: 327900, active: true },
  { id: "UID009", firstName: "Colleen", lastName: "Hurst", position: "Javascript Developer", office: "San Francisco", salary: 205500, active: true },
  { id: "UID010", firstName: "Sonya", lastName: "Frost", position: "Software Engineer", office: "Edinburgh", salary: 103600, active: true },
  { id: "UID011", firstName: "Jena", lastName: "Gaines", position: "Office Manager", office: "London", salary: 90560, active: true },
  { id: "UID012", firstName: "Quinn", lastName: "Flynn", position: "Support Lead", office: "Edinburgh", salary: 342000, active: false },
  { id: "UID013", firstName: "Charde", lastName: "Marshall", position: "Regional Director", office: "San Francisco", salary: 470600, active: true },
  { id: "UID014", firstName: "Haley", lastName: "Kennedy", position: "Senior Marketing Designer", office: "London", salary: 313500, active: true },
  { id: "UID015", firstName: "Tatyana", lastName: "Fitzpatrick", position: "Regional Director", office: "London", salary: 385750, active: true },
  { id: "UID016", firstName: "Michael", lastName: "Silva", position: "Marketing Designer", office: "London", salary: 198500, active: true },
  { id: "UID017", firstName: "Paul", lastName: "Byrd", position: "Chief Financial Officer", office: "New York", salary: 725000, active: true },
  { id: "UID018", firstName: "Gloria", lastName: "Little", position: "Systems Administrator", office: "New York", salary: 237500, active: true },
  { id: "UID019", firstName: "Bradley", lastName: "Greer", position: "Software Engineer", office: "London", salary: 132000, active: false },
  { id: "UID020", firstName: "Dai", lastName: "Rios", position: "Personnel Lead", office: "Edinburgh", salary: 217500, active: true },
  { id: "UID021", firstName: "Jenette", lastName: "Caldwell", position: "Development Lead", office: "New York", salary: 345000, active: true },
  { id: "UID022", firstName: "Yuri", lastName: "Berry", position: "Chief Marketing Officer", office: "New York", salary: 675000, active: true },
  { id: "UID023", firstName: "Caesar", lastName: "Vance", position: "Pre-Sales Support", office: "New York", salary: 106450, active: true },
  { id: "UID024", firstName: "Doris", lastName: "Wilder", position: "Sales Assistant", office: "Sydney", salary: 85600, active: true },
  { id: "UID025", firstName: "Angelica", lastName: "Ramos", position: "Chief Executive Officer", office: "London", salary: 1200000, active: true },
  { id: "UID026", firstName: "Gavin", lastName: "Joyce", position: "Developer", office: "Edinburgh", salary: 92575, active: true },
  { id: "UID027", firstName: "Jennifer", lastName: "Chang", position: "Regional Director", office: "Singapore", salary: 357650, active: true },
  { id: "UID028", firstName: "Brenden", lastName: "Wagner", position: "Software Engineer", office: "San Francisco", salary: 206850, active: true },
  { id: "UID029", firstName: "Fiona", lastName: "Green", position: "Chief Operating Officer", office: "San Francisco", salary: 850000, active: true },
  { id: "UID030", firstName: "Shou", lastName: "Itou", position: "Regional Marketing", office: "Tokyo", salary: 163000, active: true },
  { id: "UID031", firstName: "Michelle", lastName: "House", position: "Integration Specialist", office: "Sydney", salary: 95400, active: true },
  { id: "UID032", firstName: "Suki", lastName: "Burks", position: "Developer", office: "London", salary: 114500, active: true },
  { id: "UID033", firstName: "Prescott", lastName: "Bartlett", position: "Technical Author", office: "London", salary: 145000, active: false },
  { id: "UID034", firstName: "Gavin", lastName: "Cortez", position: "Team Leader", office: "San Francisco", salary: 235500, active: true },
  { id: "UID035", firstName: "Martena", lastName: "Mccray", position: "Post-Sales Support", office: "Edinburgh", salary: 324050, active: false },
  { id: "UID036", firstName: "Unity", lastName: "Butler", position: "Marketing Designer", office: "San Francisco", salary: 85675, active: true },
  { id: "UID037", firstName: "Howard", lastName: "Hatfield", position: "Office Manager", office: "San Francisco", salary: 164500, active: true },
  { id: "UID038", firstName: "Hope", lastName: "Fuentes", position: "Secretary", office: "San Francisco", salary: 109850, active: true },
  { id: "UID039", firstName: "Vivian", lastName: "Harrell", position: "Financial Controller", office: "San Francisco", salary: 452500, active: true },
  { id: "UID040", firstName: "Timothy", lastName: "Mooney", position: "Office Manager", office: "London", salary: 136200, active: false },
  { id: "UID041", firstName: "Jackson", lastName: "Bradshaw", position: "Director", office: "New York", salary: 645750, active: false },
  { id: "UID042", firstName: "Olivia", lastName: "Liang", position: "Support Engineer", office: "Singapore", salary: 234500, active: true },
  { id: "UID043", firstName: "Bruno", lastName: "Nash", position: "Software Engineer", office: "London", salary: 163500, active: false },
  { id: "UID044", firstName: "Sylvia", lastName: "McDavid", position: "Senior Financial Analyst", office: "Edinburgh", salary: 193500, active: true },
  { id: "UID045", firstName: "Finn", lastName: "Camacho", position: "Support Engineer", office: "San Francisco", salary: 87500, active: true },
  { id: "UID046", firstName: "Serge", lastName: "Baldwin", position: "Data Coordinator", office: "Singapore", salary: 138575, active: false },
  { id: "UID047", firstName: "Zenaida", lastName: "Frank", position: "Software Engineer", office: "New York", salary: 125250, active: true },
  { id: "UID048", firstName: "Zorita", lastName: "Serrano", position: "Software Engineer", office: "San Francisco", salary: 115000, active: true }
];