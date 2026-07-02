"""Seed data for major Indian government schemes.

Each scheme includes eligibility rules, benefits, documents, and application steps.
Eligibility is expressed as a dict of predicates evaluated against a user profile.
"""

SCHEMES = [
    {
        "id": "pm-kisan",
        "name": "PM Kisan Samman Nidhi",
        "name_hi": "प्रधानमंत्री किसान सम्मान निधि",
        "category": "Agriculture",
        "level": "Central",
        "short_description": "Rs. 6,000/year income support to small and marginal farmer families in three equal installments.",
        "benefits": [
            "₹6,000 per year direct benefit transfer",
            "Paid in three equal installments of ₹2,000",
            "Directly credited to Aadhaar-linked bank account"
        ],
        "eligibility_text": [
            "Small and marginal farmer families holding cultivable land",
            "Indian citizen with valid Aadhaar",
            "Not an income tax payer",
            "Not a government employee (Class I-IV) or pensioner over ₹10,000/month"
        ],
        "eligibility_rules": {
            "farmer": True,
            "citizen": True
        },
        "documents": [
            "Aadhaar Card",
            "Land ownership records (Khasra/Khatauni)",
            "Bank account details (linked to Aadhaar)",
            "Citizenship certificate / Voter ID",
            "Passport size photo"
        ],
        "application_steps": [
            "Visit pmkisan.gov.in and click 'Farmer Corner' → 'New Farmer Registration'",
            "Choose Rural/Urban farmer and enter Aadhaar number",
            "Fill personal details, bank account, and land information",
            "Upload required documents (Aadhaar, land records)",
            "Submit and note the reference number for status tracking"
        ],
        "official_link": "https://pmkisan.gov.in",
        "processing_time": "30-45 days after verification",
        "tags": ["farmer", "income-support", "central"]
    },
    {
        "id": "ayushman-bharat",
        "name": "Ayushman Bharat PM-JAY",
        "name_hi": "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना",
        "category": "Healthcare",
        "level": "Central",
        "short_description": "Health cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
        "benefits": [
            "₹5,00,000 per family per year health cover",
            "Cashless treatment at empanelled hospitals",
            "Covers 1,929+ medical procedures",
            "No cap on family size, age, or gender"
        ],
        "eligibility_text": [
            "Families listed in SECC-2011 database (rural/urban deprivation criteria)",
            "Automatic eligibility for BPL and priority households",
            "Check eligibility on official portal using mobile number"
        ],
        "eligibility_rules": {
            "income_max": 300000
        },
        "documents": [
            "Aadhaar Card",
            "Ration Card",
            "Family ID / SECC verification",
            "Mobile number linked to Aadhaar"
        ],
        "application_steps": [
            "Visit pmjay.gov.in or nearest CSC (Common Service Centre)",
            "Check eligibility with mobile number or ration card",
            "Get Ayushman Card (PMJAY e-card) generated with biometric verification",
            "Present card at any empanelled hospital for cashless treatment"
        ],
        "official_link": "https://pmjay.gov.in",
        "processing_time": "Immediate card generation at CSC",
        "tags": ["health", "insurance", "central"]
    },
    {
        "id": "pmay-g",
        "name": "PM Awas Yojana - Gramin",
        "name_hi": "प्रधानमंत्री आवास योजना - ग्रामीण",
        "category": "Housing",
        "level": "Central",
        "short_description": "Financial assistance for construction of pucca house for rural homeless and kutcha house dwellers.",
        "benefits": [
            "₹1.20 lakh in plain areas, ₹1.30 lakh in hilly/difficult areas",
            "90-95 days unskilled labour wages under MGNREGA",
            "₹12,000 for toilet under Swachh Bharat"
        ],
        "eligibility_text": [
            "Households without house or with 0/1/2 kutcha wall and roof",
            "SECC-2011 identified beneficiaries",
            "Priority to SC/ST, minorities, women, disabled"
        ],
        "eligibility_rules": {
            "income_max": 300000
        },
        "documents": [
            "Aadhaar Card",
            "Bank account passbook",
            "MGNREGA job card",
            "SBM (Swachh Bharat Mission) toilet number",
            "Caste certificate (if applicable)"
        ],
        "application_steps": [
            "Contact Gram Panchayat / Block Development Office",
            "Verify name in PMAY-G beneficiary list at pmayg.nic.in",
            "Complete Aadhaar seeding with bank account",
            "Construction supervised through geo-tagged photos",
            "Funds released in installments based on progress"
        ],
        "official_link": "https://pmayg.nic.in",
        "processing_time": "60-90 days for approval",
        "tags": ["housing", "rural", "central"]
    },
    {
        "id": "nsp-scholarship",
        "name": "National Scholarship (Post-Matric)",
        "name_hi": "राष्ट्रीय छात्रवृत्ति (मैट्रिक के बाद)",
        "category": "Education",
        "level": "Central",
        "short_description": "Scholarship for SC/ST/OBC/Minority students studying at post-matriculation level.",
        "benefits": [
            "Maintenance allowance (₹230-1,200/month based on course)",
            "Full tuition fee reimbursement",
            "Book & stationery allowance",
            "Study tour and thesis charges (for research)"
        ],
        "eligibility_text": [
            "Students belonging to SC/ST/OBC/Minority communities",
            "Family income below ₹2.5 lakh per annum",
            "Studying at post-matric (Class 11 and above) recognised institution",
            "Must be Indian citizen"
        ],
        "eligibility_rules": {
            "student": True,
            "category_in": ["SC", "ST", "OBC"],
            "income_max": 250000
        },
        "documents": [
            "Aadhaar Card",
            "Income Certificate",
            "Caste Certificate",
            "Bank Account (student's own)",
            "Previous year mark sheet",
            "Bonafide certificate from institution",
            "Passport size photo"
        ],
        "application_steps": [
            "Register at scholarships.gov.in (NSP)",
            "Choose 'Post-Matric Scholarship' scheme",
            "Fill application with academic and income details",
            "Upload scanned documents",
            "Institution verifies application; funds credited to student's bank"
        ],
        "official_link": "https://scholarships.gov.in",
        "processing_time": "3-6 months",
        "tags": ["student", "scholarship", "SC", "ST", "OBC"]
    },
    {
        "id": "nsap-old-age",
        "name": "Indira Gandhi Old Age Pension (IGNOAPS)",
        "name_hi": "इंदिरा गांधी वृद्धावस्था पेंशन योजना",
        "category": "Pension",
        "level": "Central",
        "short_description": "Monthly pension for BPL senior citizens aged 60 years and above.",
        "benefits": [
            "₹200/month for age 60-79 years",
            "₹500/month for age 80+ years",
            "State top-up may increase amount (varies by state)"
        ],
        "eligibility_text": [
            "Age 60 years and above",
            "Belong to BPL family",
            "Indian citizen"
        ],
        "eligibility_rules": {
            "age_min": 60,
            "income_max": 100000
        },
        "documents": [
            "Aadhaar Card",
            "Age proof (birth certificate / school leaving certificate)",
            "BPL card / Income certificate",
            "Bank account passbook (Aadhaar-linked)",
            "Passport size photo"
        ],
        "application_steps": [
            "Apply at Gram Panchayat / Block Office / Municipality",
            "Fill NSAP Form A with personal and bank details",
            "Attach required documents attested by Gazetted officer",
            "Verification by BDO / SDM office",
            "Pension credited monthly to bank account"
        ],
        "official_link": "https://nsap.nic.in",
        "processing_time": "45-60 days",
        "tags": ["senior", "pension", "BPL"]
    },
    {
        "id": "widow-pension",
        "name": "Indira Gandhi Widow Pension (IGNWPS)",
        "name_hi": "इंदिरा गांधी विधवा पेंशन योजना",
        "category": "Pension",
        "level": "Central",
        "short_description": "Monthly pension for widows aged 40-79 years from BPL households.",
        "benefits": [
            "₹300/month pension (Central share)",
            "Additional state contribution as applicable"
        ],
        "eligibility_text": [
            "Widow aged 40-79 years",
            "Belongs to BPL family",
            "Indian citizen"
        ],
        "eligibility_rules": {
            "age_min": 40,
            "age_max": 79,
            "gender_in": ["Female"],
            "income_max": 100000
        },
        "documents": [
            "Aadhaar Card",
            "Age proof",
            "Husband's death certificate",
            "BPL card / Income certificate",
            "Bank account (Aadhaar-linked)",
            "Passport photo"
        ],
        "application_steps": [
            "Visit Gram Panchayat / Municipal ward office",
            "Fill NSAP Form B (Widow Pension)",
            "Submit with attested documents",
            "Verification by BDO / SDM",
            "Monthly pension in bank account"
        ],
        "official_link": "https://nsap.nic.in",
        "processing_time": "45-60 days",
        "tags": ["widow", "women", "pension"]
    },
    {
        "id": "sukanya-samriddhi",
        "name": "Sukanya Samriddhi Yojana",
        "name_hi": "सुकन्या समृद्धि योजना",
        "category": "Women & Child",
        "level": "Central",
        "short_description": "Small savings scheme for the girl child with high interest and tax benefits.",
        "benefits": [
            "Attractive interest rate (~8.2% p.a.) - reviewed quarterly",
            "Tax benefit under Section 80C (up to ₹1.5 lakh/year)",
            "Tax-free maturity amount",
            "Partial withdrawal at age 18 for higher education"
        ],
        "eligibility_text": [
            "Girl child below 10 years of age",
            "Only one account per girl, max two per family",
            "Account opened by parent/legal guardian"
        ],
        "eligibility_rules": {
            "custom": "girl_child"
        },
        "documents": [
            "Birth certificate of girl child",
            "Aadhaar of girl and parent/guardian",
            "Address proof of parent/guardian",
            "Passport size photo"
        ],
        "application_steps": [
            "Visit any Post Office or authorised bank branch",
            "Fill SSA account opening form",
            "Deposit minimum ₹250 (up to ₹1.5 lakh/year)",
            "Passbook issued for the account",
            "Deposits allowed for 15 years; matures at 21 years"
        ],
        "official_link": "https://www.india.gov.in/spotlight/sukanya-samriddhi-yojana",
        "processing_time": "Same day account opening",
        "tags": ["women", "girl-child", "savings"]
    },
    {
        "id": "mudra-loan",
        "name": "PM MUDRA Yojana",
        "name_hi": "प्रधानमंत्री मुद्रा योजना",
        "category": "Entrepreneurship",
        "level": "Central",
        "short_description": "Collateral-free loans up to ₹20 lakh for micro-enterprises and small businesses.",
        "benefits": [
            "Shishu: Loans up to ₹50,000",
            "Kishore: Loans ₹50,000 to ₹5 lakh",
            "Tarun: Loans ₹5 lakh to ₹10 lakh",
            "Tarun Plus: Loans ₹10 lakh to ₹20 lakh",
            "No collateral required"
        ],
        "eligibility_text": [
            "Indian citizen with business plan for non-farm income-generating activity",
            "Micro/small manufacturing, trading, services, food-processing units",
            "No defaults with any bank / financial institution"
        ],
        "eligibility_rules": {
            "age_min": 18
        },
        "documents": [
            "Aadhaar Card",
            "PAN Card",
            "Business proof (registration/GST/shop license)",
            "Bank statements (6 months)",
            "Passport photos",
            "Quotations for machinery (if applicable)"
        ],
        "application_steps": [
            "Visit any bank branch (Public, Private, RRB, MFI, NBFC)",
            "Fill MUDRA loan application form",
            "Submit business plan and required documents",
            "Bank appraises the proposal (usually 7-15 days)",
            "Loan sanctioned and disbursed to bank account"
        ],
        "official_link": "https://www.mudra.org.in",
        "processing_time": "7-15 days for sanction",
        "tags": ["business", "entrepreneur", "loan"]
    },
    {
        "id": "startup-india",
        "name": "Startup India Seed Fund Scheme",
        "name_hi": "स्टार्टअप इंडिया सीड फंड योजना",
        "category": "Entrepreneurship",
        "level": "Central",
        "short_description": "Financial assistance for startups for proof of concept, prototype, product trials, and market entry.",
        "benefits": [
            "Up to ₹20 lakh grant for validation, proof-of-concept, prototype",
            "Up to ₹50 lakh through convertible debentures / debt for market entry",
            "Access to mentorship and incubation"
        ],
        "eligibility_text": [
            "DPIIT-recognised startup incorporated not more than 2 years ago",
            "Business idea with market fit and scalable business model",
            "Indian founder(s) with 51%+ equity",
            "Not received more than ₹10 lakh grant support from other Govt scheme"
        ],
        "eligibility_rules": {
            "age_min": 18
        },
        "documents": [
            "DPIIT startup recognition certificate",
            "Certificate of Incorporation",
            "PAN of company and directors",
            "Aadhaar of founders",
            "Pitch deck / business plan",
            "Financial projections"
        ],
        "application_steps": [
            "Get DPIIT recognition at startupindia.gov.in",
            "Apply on Seed Fund portal (seedfund.startupindia.gov.in)",
            "Select preferred incubator (list available on portal)",
            "Submit application with pitch deck and documents",
            "Selected startups pitch to incubator committee"
        ],
        "official_link": "https://seedfund.startupindia.gov.in",
        "processing_time": "60-90 days",
        "tags": ["startup", "entrepreneur", "grant"]
    },
    {
        "id": "mahila-samman",
        "name": "Mahila Samman Savings Certificate",
        "name_hi": "महिला सम्मान बचत पत्र",
        "category": "Women & Child",
        "level": "Central",
        "short_description": "One-time small savings scheme exclusively for women and girls with attractive interest.",
        "benefits": [
            "Interest rate 7.5% p.a. (compounded quarterly)",
            "Deposit ₹1,000 to ₹2,00,000",
            "Partial withdrawal after 1 year (40%)",
            "Maturity in 2 years"
        ],
        "eligibility_text": [
            "Women / girls of any age",
            "Guardian can open on behalf of minor girl"
        ],
        "eligibility_rules": {
            "gender_in": ["Female"]
        },
        "documents": [
            "KYC (Aadhaar & PAN)",
            "Passport size photo",
            "Address proof",
            "Nomination form"
        ],
        "application_steps": [
            "Visit nearest Post Office or authorised bank",
            "Fill Mahila Samman Savings account opening form",
            "Deposit lump-sum amount (₹1,000 - ₹2 lakh)",
            "Receive Savings Certificate / passbook"
        ],
        "official_link": "https://www.indiapost.gov.in",
        "processing_time": "Same day",
        "tags": ["women", "savings"]
    },
    {
        "id": "atal-pension",
        "name": "Atal Pension Yojana",
        "name_hi": "अटल पेंशन योजना",
        "category": "Pension",
        "level": "Central",
        "short_description": "Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganised sector workers.",
        "benefits": [
            "Guaranteed pension ₹1,000/₹2,000/₹3,000/₹4,000/₹5,000 per month",
            "Government co-contribution (for eligible subscribers)",
            "Nominee gets corpus after subscriber's death"
        ],
        "eligibility_text": [
            "Indian citizen aged 18-40 years",
            "Not an income tax payer (from Oct 2022)",
            "Have a savings bank account"
        ],
        "eligibility_rules": {
            "age_min": 18,
            "age_max": 40,
            "income_max": 700000
        },
        "documents": [
            "Aadhaar Card",
            "Bank account details",
            "Mobile number"
        ],
        "application_steps": [
            "Visit your bank branch or use net-banking (APY registration)",
            "Fill APY subscription form with chosen pension amount",
            "Give auto-debit consent from savings account",
            "Contribution debited monthly/quarterly/half-yearly",
            "Pension begins at age 60"
        ],
        "official_link": "https://www.npscra.nsdl.co.in/scheme-details.php",
        "processing_time": "Immediate registration",
        "tags": ["pension", "unorganised", "young"]
    },
    {
        "id": "pmsvanidhi",
        "name": "PM SVANidhi (Street Vendors)",
        "name_hi": "पीएम स्वनिधि (स्ट्रीट वेंडर)",
        "category": "Entrepreneurship",
        "level": "Central",
        "short_description": "Collateral-free working capital loan for street vendors up to ₹50,000.",
        "benefits": [
            "1st loan: ₹10,000 (12-month tenure)",
            "2nd loan: ₹20,000 on repayment",
            "3rd loan: ₹50,000 on repayment",
            "7% interest subsidy on regular repayment",
            "Cashback for digital transactions"
        ],
        "eligibility_text": [
            "Urban street vendors with Certificate of Vending or ID from ULB",
            "Vendors identified in surveys who have received Letter of Recommendation"
        ],
        "eligibility_rules": {
            "occupation_in": ["Street Vendor", "Self-Employed"]
        },
        "documents": [
            "Aadhaar Card",
            "Certificate of Vending / LoR from ULB",
            "Bank account passbook",
            "Passport photo"
        ],
        "application_steps": [
            "Visit pmsvanidhi.mohua.gov.in or nearest CSC",
            "Fill loan application with Aadhaar & vendor certificate",
            "Choose lending bank / MFI",
            "Loan approval within 30 days",
            "Repay in EMIs; get subsidy on regular repayment"
        ],
        "official_link": "https://pmsvanidhi.mohua.gov.in",
        "processing_time": "15-30 days",
        "tags": ["vendor", "loan", "urban"]
    },
    {
        "id": "disability-pension",
        "name": "Indira Gandhi Disability Pension (IGNDPS)",
        "name_hi": "इंदिरा गांधी विकलांगता पेंशन योजना",
        "category": "Pension",
        "level": "Central",
        "short_description": "Monthly pension for persons with severe or multiple disabilities from BPL families.",
        "benefits": [
            "₹300/month for age 18-79 years",
            "₹500/month for age 80+ years",
            "Additional state contribution"
        ],
        "eligibility_text": [
            "Age 18 years and above",
            "Person with severe or multiple disability (80% or more)",
            "Belongs to BPL family"
        ],
        "eligibility_rules": {
            "age_min": 18,
            "disability": True,
            "income_max": 100000
        },
        "documents": [
            "Aadhaar Card",
            "Disability Certificate (UDID)",
            "Age proof",
            "BPL card",
            "Bank passbook"
        ],
        "application_steps": [
            "Apply at Panchayat / Municipal office",
            "Fill NSAP Form C (Disability Pension)",
            "Attach disability certificate & other documents",
            "Verification by SDM office",
            "Monthly pension into bank account"
        ],
        "official_link": "https://nsap.nic.in",
        "processing_time": "45-60 days",
        "tags": ["disability", "pension"]
    },
    {
        "id": "pmjjby",
        "name": "PM Jeevan Jyoti Bima Yojana",
        "name_hi": "प्रधानमंत्री जीवन ज्योति बीमा योजना",
        "category": "Insurance",
        "level": "Central",
        "short_description": "Life insurance cover of ₹2 lakh at a nominal premium of ₹436/year.",
        "benefits": [
            "₹2,00,000 life cover in case of death (any cause)",
            "Premium only ₹436/year (auto-debit from bank)",
            "Renewable yearly"
        ],
        "eligibility_text": [
            "Indian resident aged 18-50 years",
            "Have a savings bank account",
            "Provide auto-debit consent"
        ],
        "eligibility_rules": {
            "age_min": 18,
            "age_max": 50
        },
        "documents": [
            "Aadhaar Card",
            "Bank account details",
            "Nominee details"
        ],
        "application_steps": [
            "Visit your bank branch or net-banking",
            "Fill PMJJBY enrollment form",
            "Provide auto-debit mandate",
            "Cover starts after premium debit"
        ],
        "official_link": "https://jansuraksha.gov.in",
        "processing_time": "Immediate",
        "tags": ["insurance", "life"]
    },
    {
        "id": "pmsby",
        "name": "PM Suraksha Bima Yojana",
        "name_hi": "प्रधानमंत्री सुरक्षा बीमा योजना",
        "category": "Insurance",
        "level": "Central",
        "short_description": "Accident insurance cover of ₹2 lakh at a premium of just ₹20/year.",
        "benefits": [
            "₹2,00,000 for accidental death or full disability",
            "₹1,00,000 for partial permanent disability",
            "Only ₹20/year premium"
        ],
        "eligibility_text": [
            "Indian resident aged 18-70 years",
            "Have a savings bank account",
            "Auto-debit consent"
        ],
        "eligibility_rules": {
            "age_min": 18,
            "age_max": 70
        },
        "documents": [
            "Aadhaar Card",
            "Bank account details",
            "Nominee details"
        ],
        "application_steps": [
            "Visit bank branch / net-banking",
            "Fill PMSBY enrollment form",
            "Give auto-debit mandate for ₹20",
            "Coverage active"
        ],
        "official_link": "https://jansuraksha.gov.in",
        "processing_time": "Immediate",
        "tags": ["insurance", "accident"]
    },
    {
        "id": "wb-kanyashree",
        "name": "Kanyashree Prakalpa (West Bengal)",
        "name_hi": "कन्याश्री प्रकल्प (पश्चिम बंगाल)",
        "category": "Women & Child",
        "level": "State",
        "state": "West Bengal",
        "short_description": "Cash incentives for unmarried girls in West Bengal to continue education.",
        "benefits": [
            "₹1,000/year for girls aged 13-18 studying in Class 8-12 (K1)",
            "One-time grant of ₹25,000 at age 18 if unmarried and studying (K2)",
            "K3: Assistance for university education"
        ],
        "eligibility_text": [
            "Unmarried girls aged 13-18 (K1) / 18-19 (K2)",
            "Studying in Class 8 or above",
            "Family income not exceeding ₹1.2 lakh/year (relaxed for special cases)",
            "Resident of West Bengal"
        ],
        "eligibility_rules": {
            "gender_in": ["Female"],
            "age_min": 13,
            "state_in": ["West Bengal"],
            "student": True
        },
        "documents": [
            "Aadhaar Card",
            "School Bonafide Certificate",
            "Income Certificate",
            "Unmarried declaration",
            "Bank passbook"
        ],
        "application_steps": [
            "Collect Kanyashree form (K1/K2) from school",
            "Fill and submit at school with attested documents",
            "School forwards form to DPO",
            "Approval and credit to bank account"
        ],
        "official_link": "https://wbkanyashree.gov.in",
        "processing_time": "60-90 days",
        "tags": ["women", "student", "west-bengal", "state"]
    },
    {
        "id": "mh-ladki-bahin",
        "name": "Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)",
        "name_hi": "मुख्यमंत्री माझी लाडकी बहीण योजना",
        "category": "Women & Child",
        "level": "State",
        "state": "Maharashtra",
        "short_description": "₹1,500/month financial assistance for eligible women in Maharashtra.",
        "benefits": [
            "₹1,500 per month direct benefit transfer",
            "Credited to Aadhaar-linked bank account"
        ],
        "eligibility_text": [
            "Women aged 21-65 years",
            "Resident of Maharashtra",
            "Family annual income up to ₹2.5 lakh",
            "Should have Aadhaar-linked bank account"
        ],
        "eligibility_rules": {
            "gender_in": ["Female"],
            "age_min": 21,
            "age_max": 65,
            "state_in": ["Maharashtra"],
            "income_max": 250000
        },
        "documents": [
            "Aadhaar Card",
            "Domicile / Residence Certificate",
            "Income Certificate",
            "Bank passbook (Aadhaar-linked)",
            "Passport photo"
        ],
        "application_steps": [
            "Visit Nari Shakti Doot app or Anganwadi / Setu Kendra",
            "Fill application with personal & bank details",
            "Upload documents",
            "Verification by local authority",
            "Monthly benefit credited"
        ],
        "official_link": "https://ladakibahin.maharashtra.gov.in",
        "processing_time": "30-45 days",
        "tags": ["women", "maharashtra", "state"]
    },
    {
        "id": "up-kanya-sumangala",
        "name": "Mukhyamantri Kanya Sumangala Yojana (UP)",
        "name_hi": "मुख्यमंत्री कन्या सुमंगला योजना",
        "category": "Women & Child",
        "level": "State",
        "state": "Uttar Pradesh",
        "short_description": "Financial assistance to girl child at six stages from birth to graduation.",
        "benefits": [
            "Total ₹25,000 in six installments",
            "₹5,000 at birth, ₹2,000 on 1-year immunisation, ₹3,000 at Class 1, ₹3,000 at Class 6, ₹5,000 at Class 9, ₹7,000 at graduation"
        ],
        "eligibility_text": [
            "Girl child born on/after 1st April 2019",
            "Resident of Uttar Pradesh",
            "Family income up to ₹3 lakh/year",
            "Maximum two girls per family"
        ],
        "eligibility_rules": {
            "state_in": ["Uttar Pradesh"],
            "income_max": 300000,
            "custom": "girl_child"
        },
        "documents": [
            "Birth certificate of girl child",
            "Aadhaar of parents & girl",
            "Income certificate",
            "Domicile certificate",
            "Bank passbook"
        ],
        "application_steps": [
            "Visit mksy.up.gov.in and register",
            "Fill application with child and family details",
            "Upload documents",
            "Verification by SDM",
            "Amount credited stage-wise"
        ],
        "official_link": "https://mksy.up.gov.in",
        "processing_time": "60 days",
        "tags": ["women", "girl-child", "uttar-pradesh", "state"]
    }
]


def evaluate_eligibility(scheme: dict, profile: dict) -> dict:
    """Return {'eligible': bool, 'matched': [str], 'missing': [str]}."""
    rules = scheme.get("eligibility_rules", {})
    matched, missing = [], []
    eligible = True

    age = profile.get("age")
    income = profile.get("income")
    gender = profile.get("gender")
    state = profile.get("state")
    category = profile.get("category")
    occupation = profile.get("occupation")

    if "age_min" in rules:
        if age is not None and age >= rules["age_min"]:
            matched.append(f"Age ≥ {rules['age_min']}")
        else:
            missing.append(f"Must be at least {rules['age_min']} years old")
            eligible = False
    if "age_max" in rules:
        if age is not None and age <= rules["age_max"]:
            matched.append(f"Age ≤ {rules['age_max']}")
        else:
            missing.append(f"Must be at most {rules['age_max']} years old")
            eligible = False
    if "income_max" in rules:
        if income is not None and income <= rules["income_max"]:
            matched.append(f"Annual income ≤ ₹{rules['income_max']:,}")
        else:
            missing.append(f"Annual income must be ≤ ₹{rules['income_max']:,}")
            eligible = False
    if "gender_in" in rules:
        if gender in rules["gender_in"]:
            matched.append(f"Gender: {gender}")
        else:
            missing.append(f"Only for {', '.join(rules['gender_in'])}")
            eligible = False
    if "state_in" in rules:
        if state in rules["state_in"]:
            matched.append(f"State: {state}")
        else:
            missing.append(f"Only for residents of {', '.join(rules['state_in'])}")
            eligible = False
    if "category_in" in rules:
        if category in rules["category_in"]:
            matched.append(f"Category: {category}")
        else:
            missing.append(f"Only for {', '.join(rules['category_in'])} category")
            eligible = False
    if "occupation_in" in rules:
        if occupation in rules["occupation_in"]:
            matched.append(f"Occupation: {occupation}")
        else:
            missing.append(f"Only for {', '.join(rules['occupation_in'])}")
            eligible = False
    if rules.get("farmer"):
        if profile.get("is_farmer"):
            matched.append("Registered farmer")
        else:
            missing.append("Must be a farmer")
            eligible = False
    if rules.get("student"):
        if profile.get("is_student"):
            matched.append("Currently a student")
        else:
            missing.append("Must be currently a student")
            eligible = False
    if rules.get("disability"):
        if profile.get("is_disabled"):
            matched.append("Person with disability")
        else:
            missing.append("Must be a person with disability")
            eligible = False

    # 'custom' rules are informational only; do not auto-mark eligible.
    if rules.get("custom") == "girl_child":
        matched.append("For girl child (parent may apply on behalf)")
        # If no other concrete rule matched the user, don't auto-include.
        if len(matched) == 1:
            missing.append("Applicable only if you have a girl child")
            eligible = False

    return {"eligible": eligible, "matched": matched, "missing": missing}
