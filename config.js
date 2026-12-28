// Change values between the quotes, save, upload, and reload the app.
// Keep the quotes and commas. Don't rename the words before the colons.
const CONFIG = {
  appName: "Tx2 GateKeeper",
  defaultLimit: 4,        // check-ins allowed per person
  logoutMinutes: 0,       // 0 = stay signed in

  // A group containing one of these words gets the rule.
  bannedGroups: ["BOLO"],            // do not admit
  terminatedGroups: ["terminat"],    // purple row and label

  colors: {
    bg:"#e9ecef",      // page background
    card:"#fff",    // rows and boxes
    ink:"#17202a",     // main text
    mute:"#5c6773",    // small text
    line:"#c9d0d8",    // borders
    bar:"#17324d",     // top bar
    go:"#146c43",      // check in, on site
    stop:"#a52a2a",    // check out, do not admit
    warn:"#f2b705",    // stripe and focus outline
    denyRow:"#fdeeee", // do not admit row
    termRow:"#e4dcf0", // terminated row
    term:"#5b2a86"     // terminated label
  },

  // label = what you see. aliases = column names accepted on import. Keep each key.
  fields: [
    {key:"name",    label:"Name",          aliases:["name","full name","guest name"]},
    {key:"title",   label:"Job title",     aliases:["job title","title","position"]},
    {key:"vehicle", label:"Vehicle",       aliases:["vehicle","car","vehicle description", "Vehicles"]},
    {key:"plate",   label:"License plate", aliases:["license plate","plate","tag"]},
    {key:"group",   label:"Group",         aliases:["group","groups","category","tags"]},
    {key:"notes",   label:"Notes",         aliases:["notes","note","comments"]}
  ],

  text: {
    onSiteCount: "on site",
    gate: "Gate",
    onSite: "On site",
    admin: "Admin",
    signOut: "Sign out",
    search: "Search name, plate, vehicle, title",
    allGroups: "All groups",
    addEmployee: "Add employee",
    exportDay: "Export a day",
    checkOutAll: "Check out all",
    terminated: "TERMINATED",
    doNotAdmitBadge: "DO NOT ADMIT",
    inSince: "In since",
    checkedInBy: "checked in by",
    notOnSite: "Not on site",
    checkInsUsed: "Check-ins used",
    of: "of",
    note: "Note",
    checkOut: "Check out",
    limitReached: "Limit reached",
    checkIn: "Check in",
    edit: "Edit",
    noMatches: "<p>No matches. Check the spelling or add the employee.</p>",
    officerSignIn: "Officer sign in",
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    officers: "Officers",
    resetPassword: "Reset password",
    remove: "Remove",
    addOfficer: "Add officer",
    groups: "Groups",
    delete: "Delete",
    addGroup: "Add group",
    data: "Data",
    importNames: "Import names (CSV)",
    exportNames: "Export names (CSV)",
    downloadBackup: "Download backup",
    restoreBackup: "Restore backup",
    checkIns: "Check-ins",
    noHistory: "None since the last Check out all.",
    editEmployee: "Edit employee",
    newEmployee: "Add employee",
    limitLabel: "Total check-ins allowed",
    doNotAdmit: "Do not admit",
    saveEmployee: "Save employee",
    cancel: "Cancel",
    deleteEmployee: "Delete employee",
    officerName: "Officer name",
    tempPassword: "Temporary password (8 or more)",
    supervisor: "Supervisor",
    yourPassword: "Your password",
    warning: "This affects every device and cannot be undone. Enter your password.",
    deny: "Deny",
    accept: "Accept",
    noOneOnSite: "No one is on site.",
    officerAdded: "Officer added.",
    passwordChanged: "Password changed."
  },

  // Never put a secret or service_role key here.
  supabaseUrl: "https://pzmcjlrhpbpncmcotklf.supabase.co",
  supabaseKey: "sb_publishable_2yeA9jcEZCu5oDd4aYiO8A_-k-LIB7z"
};
