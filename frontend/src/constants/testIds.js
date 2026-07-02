export const HOME = {
  emergentLink: "emergent-link",
};

export const NAV = {
  logo: "nav-logo",
  dashboard: "nav-dashboard",
  schemes: "nav-schemes",
  chat: "nav-chat",
  admin: "nav-admin",
  langSwitcher: "nav-lang-switcher",
  logout: "nav-logout",
  login: "nav-login",
  signup: "nav-signup",
  mobileToggle: "nav-mobile-toggle",
};

export const AUTH = {
  emailInput: "auth-email",
  passwordInput: "auth-password",
  nameInput: "auth-name",
  submitBtn: "auth-submit",
  toggleMode: "auth-toggle-mode",
};

export const LANDING = {
  getStarted: "landing-get-started",
  viewSchemes: "landing-view-schemes",
  hero: "landing-hero",
};

export const ONBOARD = {
  ageInput: "onboard-age",
  genderSelect: "onboard-gender",
  stateSelect: "onboard-state",
  districtInput: "onboard-district",
  occupationSelect: "onboard-occupation",
  incomeInput: "onboard-income",
  categorySelect: "onboard-category",
  studentSwitch: "onboard-student",
  disabledSwitch: "onboard-disabled",
  farmerSwitch: "onboard-farmer",
  seniorSwitch: "onboard-senior",
  submitBtn: "onboard-submit",
  nextBtn: "onboard-next",
  backBtn: "onboard-back",
};

export const DASH = {
  wrapper: "dashboard-wrapper",
  statEligible: "stat-eligible",
  statSaved: "stat-saved",
  statTotal: "stat-total",
  eligibleList: "dashboard-eligible-list",
  savedList: "dashboard-saved-list",
  viewedList: "dashboard-viewed-list",
  goToChat: "dashboard-goto-chat",
  goToSchemes: "dashboard-goto-schemes",
};

export const SCHEMES = {
  searchInput: "schemes-search",
  categorySelect: "schemes-category",
  card: (id) => `scheme-card-${id}`,
  saveBtn: (id) => `scheme-save-${id}`,
  applyBtn: "scheme-apply",
  officialLink: "scheme-official-link",
};

export const CHAT = {
  input: "chat-input",
  sendBtn: "chat-send",
  message: (role, i) => `chat-msg-${role}-${i}`,
  suggestion: (i) => `chat-suggestion-${i}`,
};

export const ADMIN = {
  wrapper: "admin-wrapper",
  createBtn: "admin-scheme-create",
  editBtn: (id) => `admin-scheme-edit-${id}`,
  deleteBtn: (id) => `admin-scheme-delete-${id}`,
  saveBtn: "admin-scheme-save",
};
