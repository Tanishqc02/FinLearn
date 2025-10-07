// Quiz Data for FinLearn Platform
const quizData = {
    topics: [
        {
            id: 'budget-taxation',
            title: 'Budget & Taxation',
            description: 'Learn about Indian budget, tax structure, and fiscal policies',
            icon: 'fa-file-invoice-dollar',
            questionCount: 30,
            isFree: true
        },
        {
            id: 'indian-banking',
            title: 'Indian Banking System',
            description: 'Understand the structure and functions of Indian banks',
            icon: 'fa-university',
            questionCount: 30,
            isFree: true
        },
        {
            id: 'rbi-monetary',
            title: 'RBI & Monetary Policy',
            description: 'Master RBI functions and monetary policy instruments',
            icon: 'fa-landmark',
            questionCount: 30,
            isFree: true
        },
        {
            id: 'stock-markets',
            title: 'Stock Markets',
            description: 'Learn about Indian stock exchanges and trading',
            icon: 'fa-chart-line',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'mutual-funds',
            title: 'Mutual Funds',
            description: 'Understand mutual fund types and investment strategies',
            icon: 'fa-coins',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'insurance',
            title: 'Insurance',
            description: 'Learn about life, health, and general insurance',
            icon: 'fa-shield-alt',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'digital-payments',
            title: 'Digital Payments',
            description: 'Master UPI, wallets, and digital payment systems',
            icon: 'fa-mobile-alt',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'credit-cards',
            title: 'Credit Cards & Loans',
            description: 'Understand credit cards, loans, and credit scores',
            icon: 'fa-credit-card',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'retirement-planning',
            title: 'Retirement Planning',
            description: 'Learn about pension schemes and retirement corpus',
            icon: 'fa-user-clock',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'real-estate',
            title: 'Real Estate Investment',
            description: 'Understand property investment and RERA',
            icon: 'fa-home',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'gold-commodities',
            title: 'Gold & Commodities',
            description: 'Learn about gold investment and commodity trading',
            icon: 'fa-gem',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'forex-trading',
            title: 'Forex Trading',
            description: 'Understand foreign exchange and currency trading',
            icon: 'fa-exchange-alt',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'financial-planning',
            title: 'Financial Planning',
            description: 'Master budgeting, saving, and wealth creation',
            icon: 'fa-calculator',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'gst',
            title: 'GST & Indirect Taxes',
            description: 'Learn about GST structure and compliance',
            icon: 'fa-receipt',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'sebi-regulations',
            title: 'SEBI & Market Regulations',
            description: 'Understand SEBI guidelines and market regulations',
            icon: 'fa-gavel',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'cryptocurrency',
            title: 'Cryptocurrency & Blockchain',
            description: 'Learn about digital currencies and blockchain',
            icon: 'fa-bitcoin',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'startup-funding',
            title: 'Startup & Funding',
            description: 'Understand startup ecosystem and funding rounds',
            icon: 'fa-rocket',
            questionCount: 30,
            isFree: false
        },
        {
            id: 'economic-indicators',
            title: 'Economic Indicators',
            description: 'Learn about GDP, inflation, and economic metrics',
            icon: 'fa-chart-bar',
            questionCount: 30,
            isFree: false
        }
    ],

    questions: {
        'indian-banking': {
            easy: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the name of India\'s central bank?',
                            options: [
                                'State Bank of India',
                                'Reserve Bank of India',
                                'Union Bank of India',
                                'Central Bank of India'
                            ],
                            correct: 1,
                            explanation: 'The Reserve Bank of India (RBI) is India\'s central bank, established on April 1, 1935.'
                        },
                        {
                            question: 'What is KYC in banking terms?',
                            options: [
                                'Keep Your Cash',
                                'Know Your Customer',
                                'Key Year Calculation',
                                'Keep Your Card'
                            ],
                            correct: 1,
                            explanation: 'KYC (Know Your Customer) is a process by which banks verify the identity of their clients.'
                        },
                        {
                            question: 'What is NEFT?',
                            options: [
                                'National Electronic Fund Transfer',
                                'New Electronic Fast Transfer',
                                'National Express Fund Transfer',
                                'New Express Financial Transfer'
                            ],
                            correct: 0,
                            explanation: 'NEFT (National Electronic Fund Transfer) is an electronic funds transfer system operated by RBI.'
                        },
                        {
                            question: 'Which type of account typically offers the highest interest rate?',
                            options: [
                                'Savings Account',
                                'Current Account',
                                'Fixed Deposit Account',
                                'Recurring Deposit Account'
                            ],
                            correct: 2,
                            explanation: 'Fixed Deposit (FD) accounts typically offer higher interest rates compared to other types of bank accounts.'
                        },
                        {
                            question: 'What is the minimum balance required for a zero balance savings account?',
                            options: ['₹1000', '₹500', '₹100', '₹0'],
                            correct: 3,
                            explanation: 'A zero balance savings account, as the name suggests, requires no minimum balance to be maintained.'
                        },
                        {
                            question: 'What does ATM stand for?',
                            options: [
                                'Automated Teller Machine',
                                'Automatic Transaction Machine',
                                'Advanced Transfer Method',
                                'Automated Transfer Machine'
                            ],
                            correct: 0,
                            explanation: 'ATM stands for Automated Teller Machine, which allows customers to perform basic banking transactions without a human teller.'
                        },
                        {
                            question: 'Which of the following is NOT a nationalized bank in India?',
                            options: [
                                'Punjab National Bank',
                                'Bank of Baroda',
                                'HDFC Bank',
                                'State Bank of India'
                            ],
                            correct: 2,
                            explanation: 'HDFC Bank is a private sector bank, while the others are public sector (nationalized) banks.'
                        },
                        {
                            question: 'What is the full form of IFSC code?',
                            options: [
                                'Indian Financial System Code',
                                'International Financial Service Code',
                                'Indian Federal Service Code',
                                'Inter-bank Financial System Code'
                            ],
                            correct: 0,
                            explanation: 'IFSC (Indian Financial System Code) is an 11-digit alphanumeric code used for electronic fund transfers in India.'
                        },
                        {
                            question: 'Which service allows instant 24x7 interbank fund transfer?',
                            options: ['NEFT', 'RTGS', 'IMPS', 'Cheque'],
                            correct: 2,
                            explanation: 'IMPS (Immediate Payment Service) provides instant 24x7 interbank fund transfer service, including on holidays.'
                        },
                        {
                            question: 'What is the maximum deposit insurance cover provided by DICGC per depositor per bank?',
                            options: ['₹1 lakh', '₹2 lakhs', '₹5 lakhs', '₹10 lakhs'],
                            correct: 2,
                            explanation: 'DICGC (Deposit Insurance and Credit Guarantee Corporation) provides insurance cover of up to ₹5 lakhs per depositor per bank.'
                        }
                    ]
                }
            ],
            medium: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is CRR in banking terms?',
                            options: [
                                'Current Rate of Return',
                                'Cash Reserve Ratio',
                                'Credit Rate Requirement',
                                'Capital Return Ratio'
                            ],
                            correct: 1,
                            explanation: 'CRR (Cash Reserve Ratio) is the percentage of deposits that banks must maintain with RBI.'
                        },
                        {
                            question: 'Which organization provides deposit insurance in India?',
                            options: [
                                'RBI',
                                'SEBI',
                                'DICGC',
                                'IRDAI'
                            ],
                            correct: 2,
                            explanation: 'The Deposit Insurance and Credit Guarantee Corporation (DICGC) provides deposit insurance in India.'
                        },
                        {
                            question: 'What is the current deposit insurance coverage limit per depositor?',
                            options: [
                                '₹1 lakh',
                                '₹3 lakh',
                                '₹5 lakh',
                                '₹10 lakh'
                            ],
                            correct: 2,
                            explanation: 'DICGC provides insurance coverage up to ₹5 lakh per depositor per bank.'
                        },
                        {
                            question: 'What is the purpose of SLR?',
                            options: [
                                'To control bank lending',
                                'To maintain liquidity',
                                'To protect depositors',
                                'All of the above'
                            ],
                            correct: 3,
                            explanation: 'Statutory Liquidity Ratio (SLR) serves multiple purposes including controlling lending, maintaining liquidity, and protecting depositors.'
                        },
                        {
                            question: 'What is a core banking solution (CBS)?',
                            options: [
                                'A type of bank account',
                                'A centralized banking software',
                                'A banking regulation',
                                'A type of loan'
                            ],
                            correct: 1,
                            explanation: 'CBS is a centralized software that allows customers to access their accounts from any branch of the bank.'
                        },
                        {
                            question: 'What is the difference between NEFT and RTGS?',
                            options: [
                                'NEFT is faster than RTGS',
                                'RTGS has no minimum limit',
                                'RTGS is real-time, NEFT is batch-wise',
                                'NEFT is more expensive'
                            ],
                            correct: 2,
                            explanation: 'RTGS (Real Time Gross Settlement) processes transactions in real-time, while NEFT processes in batches.'
                        },
                        {
                            question: 'What is NPA in banking?',
                            options: [
                                'New Payment Account',
                                'Non-Performing Asset',
                                'National Payment Authority',
                                'Net Profit Analysis'
                            ],
                            correct: 1,
                            explanation: 'NPA (Non-Performing Asset) refers to loans where borrowers have stopped making payments for 90 days or more.'
                        },
                        {
                            question: 'What is the minimum amount for RTGS transaction?',
                            options: ['₹1,000', '₹2 lakhs', '₹5 lakhs', 'No minimum'],
                            correct: 3,
                            explanation: 'As per RBI guidelines, there is no minimum amount for RTGS transactions (changed from ₹2 lakhs in 2019).'
                        },
                        {
                            question: 'What does CASA ratio indicate in banking?',
                            options: [
                                'Loan quality',
                                'Low-cost deposits',
                                'Capital adequacy',
                                'Asset quality'
                            ],
                            correct: 1,
                            explanation: 'CASA (Current Account Savings Account) ratio indicates the proportion of low-cost deposits, which is beneficial for banks.'
                        },
                        {
                            question: 'What is Priority Sector Lending?',
                            options: [
                                'Lending to high-net-worth individuals',
                                'Lending to priority sectors like agriculture, MSMEs',
                                'Lending at priority interest rates',
                                'Lending to government projects'
                            ],
                            correct: 1,
                            explanation: 'Priority Sector Lending mandates banks to lend a certain percentage to sectors like agriculture, MSMEs, education, and housing.'
                        }
                    ]
                }
            ],
            hard: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the Basel framework?',
                            options: [
                                'International banking regulations',
                                'Indian banking law',
                                'Banking software',
                                'Risk assessment tool'
                            ],
                            correct: 0,
                            explanation: 'Basel norms are international banking regulations designed to maintain bank stability and manage risks.'
                        },
                        {
                            question: 'What is the concept of Priority Sector Lending?',
                            options: [
                                'Lending to government sectors',
                                'Lending to specific sectors as per RBI guidelines',
                                'High-interest loans',
                                'Corporate lending'
                            ],
                            correct: 1,
                            explanation: 'Priority Sector Lending requires banks to lend a specified portion of their credit to designated priority sectors.'
                        },
                        {
                            question: 'What is the difference between CAMELS and CACS ratings?',
                            options: [
                                'CAMELS is for banks, CACS for NBFCs',
                                'CAMELS is international, CACS is Indian',
                                'They are the same',
                                'CAMELS is older, CACS is newer'
                            ],
                            correct: 0,
                            explanation: 'CAMELS is a bank rating system while CACS (Capital, Asset Quality, Compliance, Systems & Control) is for NBFCs.'
                        },
                        {
                            question: 'What is the concept of countercyclical capital buffer?',
                            options: [
                                'Regular capital requirement',
                                'Additional capital during economic growth',
                                'Reduced capital requirement',
                                'Fixed capital requirement'
                            ],
                            correct: 1,
                            explanation: 'Countercyclical capital buffer requires banks to build up additional capital during periods of economic growth.'
                        },
                        {
                            question: 'What is the difference between On-Lending and Co-Lending?',
                            options: [
                                'No difference',
                                'On-Lending is direct, Co-Lending is shared',
                                'On-Lending is through intermediaries, Co-Lending is partnership',
                                'On-Lending is short-term, Co-Lending is long-term'
                            ],
                            correct: 2,
                            explanation: 'On-Lending involves lending through intermediaries, while Co-Lending is a partnership between banks and NBFCs.'
                        },
                        {
                            question: 'What is the Capital Adequacy Ratio (CAR) minimum requirement for Indian banks?',
                            options: ['6%', '9%', '11.5%', '15%'],
                            correct: 1,
                            explanation: 'As per Basel III norms, Indian banks must maintain a minimum CAR of 9%, which is higher than the Basel minimum of 8%.'
                        },
                        {
                            question: 'What is the concept of "Prompt Corrective Action" (PCA) framework?',
                            options: [
                                'Quick loan approval process',
                                'RBI supervision of weak banks',
                                'Fast payment system',
                                'Immediate fraud detection'
                            ],
                            correct: 1,
                            explanation: 'PCA is an RBI framework for supervising banks that breach certain regulatory thresholds related to capital, asset quality, and profitability.'
                        },
                        {
                            question: 'What is the difference between Tier 1 and Tier 2 capital?',
                            options: [
                                'Tier 1 is core capital, Tier 2 is supplementary',
                                'Tier 1 is debt, Tier 2 is equity',
                                'No difference',
                                'Tier 1 is short-term, Tier 2 is long-term'
                            ],
                            correct: 0,
                            explanation: 'Tier 1 capital consists of core capital (equity and disclosed reserves), while Tier 2 is supplementary capital (subordinated debt, hybrid instruments).'
                        },
                        {
                            question: 'What is the concept of "Bancassurance"?',
                            options: [
                                'Bank deposit insurance',
                                'Banks selling insurance products',
                                'Insurance for bank employees',
                                'Bank loan insurance'
                            ],
                            correct: 1,
                            explanation: 'Bancassurance is a partnership between banks and insurance companies where banks sell insurance products to their customers.'
                        },
                        {
                            question: 'What is the Liquidity Coverage Ratio (LCR)?',
                            options: [
                                'Ratio of loans to deposits',
                                'Ratio of high-quality liquid assets to net cash outflows',
                                'Ratio of capital to assets',
                                'Ratio of profits to revenue'
                            ],
                            correct: 1,
                            explanation: 'LCR ensures banks hold sufficient high-quality liquid assets to survive a 30-day stressed funding scenario, as per Basel III norms.'
                        }
                    ]
                }
            ]
        },
        'rbi-monetary': {
            easy: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the primary objective of RBI?',
                            options: [
                                'Maximizing profit',
                                'Maintaining price stability',
                                'Providing loans',
                                'Managing stock market'
                            ],
                            correct: 1,
                            explanation: 'The primary objective of RBI is to maintain price stability while keeping growth in mind.'
                        },
                        {
                            question: 'What is Repo Rate?',
                            options: [
                                'Rate at which RBI lends to banks',
                                'Rate at which banks lend to customers',
                                'Rate of inflation',
                                'Rate of economic growth'
                            ],
                            correct: 0,
                            explanation: 'Repo Rate is the rate at which RBI lends money to commercial banks.'
                        },
                        {
                            question: 'Who is the current RBI Governor?',
                            options: [
                                'Urjit Patel',
                                'Raghuram Rajan',
                                'Shaktikanta Das',
                                'D. Subbarao'
                            ],
                            correct: 2,
                            explanation: 'Shaktikanta Das is the current Governor of the Reserve Bank of India.'
                        },
                        {
                            question: 'What is the meaning of monetary policy?',
                            options: [
                                'Government\'s spending policy',
                                'RBI\'s policy to control money supply and interest rates',
                                'Bank\'s lending policy',
                                'Foreign exchange policy'
                            ],
                            correct: 1,
                            explanation: 'Monetary policy refers to RBI\'s actions to control money supply and interest rates in the economy.'
                        },
                        {
                            question: 'How often does RBI conduct monetary policy reviews?',
                            options: [
                                'Monthly',
                                'Bi-monthly',
                                'Quarterly',
                                'Annually'
                            ],
                            correct: 1,
                            explanation: 'RBI conducts bi-monthly monetary policy reviews, typically six times a year.'
                        }
                    ]
                }
            ],
            medium: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the Monetary Policy Committee (MPC)?',
                            options: [
                                'A committee of bank CEOs',
                                'RBI\'s committee for setting interest rates',
                                'Government committee for budget',
                                'Committee for foreign investment'
                            ],
                            correct: 1,
                            explanation: 'MPC is a committee responsible for fixing the benchmark interest rate in India.'
                        },
                        {
                            question: 'What is LAF?',
                            options: [
                                'Liquidity Adjustment Facility',
                                'Loan Approval Framework',
                                'Legal Action Fund',
                                'Limited Access Facility'
                            ],
                            correct: 0,
                            explanation: 'LAF (Liquidity Adjustment Facility) is a monetary policy tool used by RBI to manage liquidity.'
                        },
                        {
                            question: 'What is MSF?',
                            options: [
                                'Money Supply Framework',
                                'Marginal Standing Facility',
                                'Market Stability Fund',
                                'Monetary Support Facility'
                            ],
                            correct: 1,
                            explanation: 'MSF is an emergency funding window for banks to borrow from RBI.'
                        },
                        {
                            question: 'What is the composition of MPC?',
                            options: [
                                '3 RBI members, 3 external members',
                                '4 RBI members, 2 external members',
                                '2 RBI members, 4 external members',
                                'All RBI members'
                            ],
                            correct: 0,
                            explanation: 'MPC consists of 3 members from RBI (including Governor) and 3 external members appointed by government.'
                        },
                        {
                            question: 'What is Open Market Operations (OMO)?',
                            options: [
                                'Stock market operations',
                                'Foreign exchange operations',
                                'Buying/selling government securities',
                                'Bank branch operations'
                            ],
                            correct: 2,
                            explanation: 'OMOs are the buying and selling of government securities by RBI to control money supply.'
                        }
                    ]
                }
            ],
            hard: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the concept of Operation Twist?',
                            options: [
                                'Currency exchange operation',
                                'Simultaneous purchase of long-term and sale of short-term securities',
                                'Bank merger process',
                                'Foreign investment regulation'
                            ],
                            correct: 1,
                            explanation: 'Operation Twist involves RBI simultaneously buying long-term and selling short-term government securities.'
                        },
                        {
                            question: 'What is the difference between liquidity trap and credit trap?',
                            options: [
                                'They are the same',
                                'Liquidity trap is excess liquidity, credit trap is low lending',
                                'Liquidity trap is low interest rates with no effect, credit trap is high risk perception',
                                'Both B and C'
                            ],
                            correct: 3,
                            explanation: 'Liquidity trap occurs when low interest rates don\'t stimulate economy; credit trap is when banks avoid lending despite liquidity.'
                        },
                        {
                            question: 'What is Quantity Theory of Money?',
                            options: [
                                'Theory about money supply',
                                'Theory linking money supply to price level',
                                'Theory about interest rates',
                                'Theory about bank reserves'
                            ],
                            correct: 1,
                            explanation: 'Quantity Theory of Money states that there is a direct relationship between money supply and price level.'
                        },
                        {
                            question: 'What is the concept of Monetary Transmission?',
                            options: [
                                'Transfer of money between banks',
                                'Process by which monetary policy affects economy',
                                'Money supply calculation',
                                'Interest rate changes'
                            ],
                            correct: 1,
                            explanation: 'Monetary Transmission refers to how changes in monetary policy affect the real economy.'
                        },
                        {
                            question: 'What is Forward Guidance in monetary policy?',
                            options: [
                                'Future interest rate predictions',
                                'Central bank\'s communication about future monetary policy',
                                'Economic forecasting',
                                'Banking guidelines'
                            ],
                            correct: 1,
                            explanation: 'Forward Guidance is central bank\'s communication about likely future course of monetary policy.'
                        }
                    ]
                }
            ]
        },
        'budget-taxation': {
            easy: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the full form of GST?',
                            options: [
                                'Goods and Services Tax',
                                'General Sales Tax',
                                'Government Service Tax',
                                'Goods and Supply Tax'
                            ],
                            correct: 0,
                            explanation: 'GST stands for Goods and Services Tax, which is an indirect tax levied on the supply of goods and services in India.'
                        },
                        {
                            question: 'Which ministry presents the Union Budget in India?',
                            options: [
                                'Ministry of Commerce',
                                'Ministry of Finance',
                                'Ministry of Home Affairs',
                                'Ministry of Planning'
                            ],
                            correct: 1,
                            explanation: 'The Union Budget is presented by the Ministry of Finance, typically by the Finance Minister.'
                        },
                        {
                            question: 'What is the current standard GST rate for most goods in India?',
                            options: ['5%', '12%', '18%', '28%'],
                            correct: 2,
                            explanation: '18% is the standard GST rate applicable to most goods and services in India.'
                        },
                        {
                            question: 'What does the term "Fiscal Deficit" mean?',
                            options: [
                                'Total government revenue',
                                'Difference between total revenue and total expenditure',
                                'Total government expenditure',
                                'Foreign exchange reserves'
                            ],
                            correct: 1,
                            explanation: 'Fiscal Deficit is the difference between the government\'s total revenue and total expenditure.'
                        },
                        {
                            question: 'Which section of Income Tax Act provides deduction for life insurance premium?',
                            options: ['Section 80C', 'Section 80D', 'Section 24', 'Section 10'],
                            correct: 0,
                            explanation: 'Section 80C of the Income Tax Act provides deduction for life insurance premium payments up to ₹1.5 lakh.'
                        },
                        {
                            question: 'What is the basic exemption limit for individual taxpayers below 60 years (Old Regime)?',
                            options: ['₹2 lakh', '₹2.5 lakh', '₹3 lakh', '₹5 lakh'],
                            correct: 1,
                            explanation: 'The basic exemption limit for individuals below 60 years is ₹2.5 lakh under the old tax regime.'
                        },
                        {
                            question: 'When is the Union Budget typically presented in India?',
                            options: ['January 1', 'February 1', 'March 31', 'April 1'],
                            correct: 1,
                            explanation: 'The Union Budget is typically presented on February 1st every year in the Parliament.'
                        },
                        {
                            question: 'What is TDS?',
                            options: [
                                'Tax Deducted at Source',
                                'Total Direct Sales',
                                'Tax Distribution System',
                                'Total Deduction Scheme'
                            ],
                            correct: 0,
                            explanation: 'TDS stands for Tax Deducted at Source, where tax is deducted before making payment to the recipient.'
                        },
                        {
                            question: 'Which form is used for filing income tax returns by salaried individuals?',
                            options: ['ITR-1', 'ITR-2', 'ITR-3', 'ITR-4'],
                            correct: 0,
                            explanation: 'ITR-1 (Sahaj) is used by salaried individuals with income up to ₹50 lakh from salary, one house property, and other sources.'
                        },
                        {
                            question: 'What is the maximum deduction available under Section 80C?',
                            options: ['₹1 lakh', '₹1.5 lakh', '₹2 lakh', '₹2.5 lakh'],
                            correct: 1,
                            explanation: 'The maximum deduction available under Section 80C is ₹1.5 lakh per financial year.'
                        }
                    ]
                }
            ],
            medium: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the difference between Direct Tax and Indirect Tax?',
                            options: [
                                'Direct tax is paid by consumers, indirect by businesses',
                                'Direct tax burden cannot be shifted, indirect tax burden can be shifted',
                                'Direct tax is collected by states, indirect by center',
                                'There is no difference'
                            ],
                            correct: 1,
                            explanation: 'Direct taxes like income tax cannot be shifted to others, while indirect taxes like GST can be passed on to consumers.'
                        },
                        {
                            question: 'What is the purpose of Finance Bill in the budget?',
                            options: [
                                'To allocate funds to ministries',
                                'To propose changes in tax laws',
                                'To present economic survey',
                                'To announce new schemes'
                            ],
                            correct: 1,
                            explanation: 'The Finance Bill contains proposals for levy of new taxes, modification of existing tax structure, or continuance of existing tax structure.'
                        },
                        {
                            question: 'Which committee recommended the implementation of GST in India?',
                            options: [
                                'Kelkar Committee',
                                'Vijay Kelkar Committee',
                                'Raja Chelliah Committee',
                                'Parthasarathi Shome Committee'
                            ],
                            correct: 0,
                            explanation: 'The Kelkar Committee recommended the implementation of GST in India to simplify the indirect tax structure.'
                        },
                        {
                            question: 'What is Capital Gains Tax?',
                            options: [
                                'Tax on salary income',
                                'Tax on profit from sale of capital assets',
                                'Tax on business income',
                                'Tax on rental income'
                            ],
                            correct: 1,
                            explanation: 'Capital Gains Tax is levied on the profit earned from the sale of capital assets like property, stocks, or mutual funds.'
                        },
                        {
                            question: 'What is the lock-in period for ELSS (Equity Linked Savings Scheme)?',
                            options: ['1 year', '3 years', '5 years', '10 years'],
                            correct: 1,
                            explanation: 'ELSS has a lock-in period of 3 years, which is the shortest among all tax-saving investments under Section 80C.'
                        },
                        {
                            question: 'What does "Revenue Deficit" indicate?',
                            options: [
                                'Total government debt',
                                'Excess of revenue expenditure over revenue receipts',
                                'Shortage of foreign reserves',
                                'Trade deficit'
                            ],
                            correct: 1,
                            explanation: 'Revenue Deficit occurs when revenue expenditure exceeds revenue receipts, indicating the government is spending more than it earns.'
                        },
                        {
                            question: 'Which of the following is NOT covered under Section 80C?',
                            options: [
                                'PPF contributions',
                                'Life insurance premium',
                                'Health insurance premium',
                                'ELSS investments'
                            ],
                            correct: 2,
                            explanation: 'Health insurance premium is covered under Section 80D, not Section 80C. Section 80C covers PPF, life insurance, and ELSS.'
                        },
                        {
                            question: 'What is the concept of "Tax Slab"?',
                            options: [
                                'Fixed tax rate for all',
                                'Different tax rates for different income ranges',
                                'Tax exemption limit',
                                'Corporate tax rate'
                            ],
                            correct: 1,
                            explanation: 'Tax slabs are income ranges with different tax rates, implementing progressive taxation where higher income is taxed at higher rates.'
                        },
                        {
                            question: 'What is Advance Tax?',
                            options: [
                                'Tax paid in advance for next year',
                                'Tax paid in installments during the year',
                                'Tax refund',
                                'Tax penalty'
                            ],
                            correct: 1,
                            explanation: 'Advance Tax is the income tax paid in installments during the financial year instead of a lump sum at year-end.'
                        },
                        {
                            question: 'Which budget document provides details of government receipts and expenditure?',
                            options: [
                                'Economic Survey',
                                'Finance Bill',
                                'Annual Financial Statement',
                                'Outcome Budget'
                            ],
                            correct: 2,
                            explanation: 'The Annual Financial Statement shows the estimated receipts and expenditure of the government for a financial year.'
                        }
                    ]
                }
            ],
            hard: [
                {
                    set: 1,
                    questions: [
                        {
                            question: 'What is the concept of "Fiscal Consolidation"?',
                            options: [
                                'Increasing government spending',
                                'Reducing fiscal deficit through revenue increase and expenditure control',
                                'Merging of state budgets',
                                'Privatization of public sector'
                            ],
                            correct: 1,
                            explanation: 'Fiscal Consolidation is a policy aimed at reducing fiscal deficit and debt accumulation through increased revenue and controlled expenditure.'
                        },
                        {
                            question: 'What is the difference between Plan and Non-Plan Expenditure (before merger)?',
                            options: [
                                'Plan is for infrastructure, Non-Plan for salaries',
                                'Plan is for development, Non-Plan for maintenance',
                                'Plan is capital expenditure, Non-Plan is revenue expenditure',
                                'There is no difference'
                            ],
                            correct: 1,
                            explanation: 'Plan expenditure was for developmental activities and new schemes, while Non-Plan was for maintaining existing services and committed expenditure.'
                        },
                        {
                            question: 'What is the FRBM Act?',
                            options: [
                                'Foreign Reserve and Budget Management',
                                'Fiscal Responsibility and Budget Management',
                                'Financial Regulation and Banking Management',
                                'Federal Revenue and Budget Monitoring'
                            ],
                            correct: 1,
                            explanation: 'FRBM Act (Fiscal Responsibility and Budget Management) aims to ensure fiscal discipline and reduce fiscal deficit.'
                        },
                        {
                            question: 'What is "Input Tax Credit" in GST?',
                            options: [
                                'Tax refund on exports',
                                'Credit for tax paid on inputs used in production',
                                'Discount on bulk purchases',
                                'Tax exemption for small businesses'
                            ],
                            correct: 1,
                            explanation: 'Input Tax Credit allows businesses to reduce their GST liability by claiming credit for GST paid on inputs used in production.'
                        },
                        {
                            question: 'What is the concept of "Tax Buoyancy"?',
                            options: [
                                'Tax collection efficiency',
                                'Responsiveness of tax revenue to changes in GDP',
                                'Tax evasion rate',
                                'Tax refund speed'
                            ],
                            correct: 1,
                            explanation: 'Tax Buoyancy measures how responsive tax revenue is to changes in GDP, indicating the elasticity of the tax system.'
                        },
                        {
                            question: 'What is the difference between "Revenue Expenditure" and "Capital Expenditure"?',
                            options: [
                                'Revenue is for salaries, Capital is for infrastructure',
                                'Revenue creates assets, Capital does not',
                                'Revenue is recurring, Capital creates long-term assets',
                                'There is no difference'
                            ],
                            correct: 2,
                            explanation: 'Revenue Expenditure is recurring (salaries, subsidies), while Capital Expenditure creates long-term assets (infrastructure, machinery).'
                        },
                        {
                            question: 'What is "Minimum Alternate Tax (MAT)"?',
                            options: [
                                'Minimum tax for individuals',
                                'Tax on companies showing book profits but zero tax liability',
                                'Tax on agricultural income',
                                'Tax on foreign income'
                            ],
                            correct: 1,
                            explanation: 'MAT ensures that companies with book profits but zero tax liability due to exemptions pay a minimum tax of 15% on book profits.'
                        },
                        {
                            question: 'What is the concept of "Tax Expenditure"?',
                            options: [
                                'Government spending on tax collection',
                                'Revenue foregone due to tax exemptions and deductions',
                                'Tax paid by government employees',
                                'Cost of tax administration'
                            ],
                            correct: 1,
                            explanation: 'Tax Expenditure refers to revenue foregone by the government due to tax exemptions, deductions, and preferential tax treatments.'
                        },
                        {
                            question: 'What is "Reverse Charge Mechanism" in GST?',
                            options: [
                                'Tax refund process',
                                'Recipient pays tax instead of supplier',
                                'Tax on returned goods',
                                'Penalty for late payment'
                            ],
                            correct: 1,
                            explanation: 'Under Reverse Charge Mechanism, the recipient of goods/services is liable to pay GST instead of the supplier.'
                        },
                        {
                            question: 'What is the "Laffer Curve" concept in taxation?',
                            options: [
                                'Tax collection timeline',
                                'Relationship between tax rates and tax revenue',
                                'Tax evasion pattern',
                                'Tax refund curve'
                            ],
                            correct: 1,
                            explanation: 'The Laffer Curve shows that beyond a certain point, increasing tax rates may actually decrease tax revenue due to reduced economic activity.'
                        }
                    ]
                }
            ]
        }
    }
};