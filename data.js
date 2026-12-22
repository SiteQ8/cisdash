// The frameworks the controls are compared with. The numbers and their short titles are those of the Sadu register,
// https://github.com/SiteQ8/Sadu, and the comparison with the CIS Controls is the author's.
const frameworks = [
  {
    id: 'pci', name: 'PCI DSS 4.0.1',
    titles: {
      '1.2': ['إعداد ضوابط أمن الشبكة وصيانتها', 'Network security controls configured and maintained'],
      '1.3': ['تقييد الوصول الشبكي إلى بيئة بيانات حاملي البطاقات ومنها', 'Network access to and from the cardholder data environment restricted'],
      '1.4': ['ضبط الاتصالات بين الشبكات الموثوقة وغير الموثوقة', 'Connections between trusted and untrusted networks controlled'],
      '2.2': ['ضبط مكونات النظام وإدارتها بأمان', 'System components configured and managed securely'],
      '3.2': ['تخزين أقل قدر ممكن من بيانات الحساب', 'Storage of account data kept to a minimum'],
      '3.5': ['تأمين أرقام البطاقات أينما خزنت', 'Card numbers secured wherever stored'],
      '4.2': ['حماية أرقام البطاقات بتشفير قوي أثناء الإرسال', 'Card numbers protected with strong cryptography during transmission'],
      '5.2': ['منع البرمجيات الخبيثة أو كشفها ومعالجتها', 'Malware prevented or detected and addressed'],
      '5.3': ['إبقاء آليات مكافحة البرمجيات الخبيثة فعالة ومحدثة ومراقبة', 'Anti-malware mechanisms active, maintained and monitored'],
      '5.4': ['حماية المستخدمين بآليات مكافحة التصيد', 'Anti-phishing mechanisms protect users'],
      '6.2': ['تطوير البرمجيات المخصصة بأمان', 'Bespoke and custom software developed securely'],
      '6.3': ['تحديد الثغرات الأمنية ومعالجتها', 'Security vulnerabilities identified and addressed'],
      '6.4': ['حماية تطبيقات الويب العامة من الهجمات', 'Public-facing web applications protected against attacks'],
      '7.2': ['تحديد الوصول إلى المكونات والبيانات ومنحه على الوجه المناسب', 'Access to components and data defined and assigned appropriately'],
      '7.3': ['إدارة الوصول بأنظمة التحكم فيه', 'Access managed through access control systems'],
      '8.2': ['إدارة هويات المستخدمين وحساباتهم طوال دورة حياتها', 'User identities and accounts managed through their lifecycle'],
      '8.3': ['تطبيق المصادقة القوية وإدارتها', 'Strong authentication established and managed'],
      '8.4': ['المصادقة متعددة العوامل للوصول إلى البيئة', 'Multi-factor authentication for access into the environment'],
      '8.6': ['الإدارة الصارمة لحسابات التطبيقات والأنظمة', 'Application and system accounts strictly managed'],
      '9.4': ['تخزين الوسائط الحاملة لبيانات البطاقات وتوزيعها وإتلافها بأمان', 'Media with cardholder data stored, distributed and destroyed securely'],
      '10.2': ['سجلات تدقيق تعين على كشف غير المعتاد وعلى التحقيق الرقمي', 'Audit logs support anomaly detection and forensics'],
      '10.3': ['حماية سجلات التدقيق من الإتلاف والتعديل', 'Audit logs protected from destruction and modification'],
      '10.4': ['مراجعة سجلات التدقيق لرصد غير المعتاد', 'Audit logs reviewed for anomalies'],
      '10.5': ['الاحتفاظ بسجل التدقيق التاريخي وإتاحته', 'Audit log history retained and available'],
      '10.6': ['مزامنة الوقت حتى يتطابق التوقيت في الأنظمة', 'Time synchronization supports consistent time'],
      '11.2': ['تحديد نقاط الوصول اللاسلكية ومراقبتها', 'Wireless access points identified and monitored'],
      '11.3': ['تحديد الثغرات الخارجية والداخلية ومعالجتها', 'External and internal vulnerabilities identified and addressed'],
      '11.4': ['إجراء اختبارات الاختراق الخارجية والداخلية', 'External and internal penetration testing performed'],
      '11.5': ['كشف اختراقات الشبكة وتغييرات الملفات غير المتوقعة', 'Network intrusions and unexpected file changes detected'],
      '12.5': ['توثيق النطاق والتحقق منه', 'Scope documented and validated'],
      '12.6': ['التوعية الأمنية المستمرة', 'Ongoing security awareness education'],
      '12.8': ['إدارة مخاطر مزودي الخدمات الخارجيين', 'Risk from third-party service providers managed'],
      '12.10': ['الاستجابة الفورية للحوادث الأمنية', 'Security incidents responded to immediately']
    }
  },
  {
    id: 'iso', name: 'ISO/IEC 27001:2022',
    titles: {
      'A.5.9': ['جرد المعلومات والأصول', 'Inventory of information and assets'],
      'A.5.12': ['تصنيف المعلومات', 'Classification of information'],
      'A.5.14': ['نقل المعلومات', 'Information transfer'],
      'A.5.15': ['التحكم في الوصول', 'Access control'],
      'A.5.16': ['إدارة الهويات', 'Identity management'],
      'A.5.17': ['معلومات المصادقة', 'Authentication information'],
      'A.5.18': ['حقوق الوصول', 'Access rights'],
      'A.5.19': ['الأمن في العلاقات مع الموردين', 'Security in supplier relationships'],
      'A.5.20': ['الأمن في اتفاقيات الموردين', 'Security within supplier agreements'],
      'A.5.22': ['مراقبة خدمات الموردين وتغييرها', 'Monitoring and change of supplier services'],
      'A.5.24': ['التخطيط لإدارة الحوادث والاستعداد لها', 'Incident management planning and preparation'],
      'A.5.26': ['الاستجابة للحوادث الأمنية', 'Response to security incidents'],
      'A.5.27': ['التعلم من الحوادث الأمنية', 'Learning from security incidents'],
      'A.6.3': ['التوعية الأمنية والتعليم والتدريب', 'Security awareness, education and training'],
      'A.6.8': ['الإبلاغ عن الأحداث الأمنية', 'Security event reporting'],
      'A.8.2': ['الصلاحيات الحساسة', 'Privileged access rights'],
      'A.8.5': ['المصادقة الآمنة', 'Secure authentication'],
      'A.8.7': ['الحماية من البرمجيات الخبيثة', 'Protection against malware'],
      'A.8.8': ['إدارة الثغرات التقنية', 'Management of technical vulnerabilities'],
      'A.8.9': ['إدارة الإعدادات', 'Configuration management'],
      'A.8.10': ['حذف المعلومات', 'Information deletion'],
      'A.8.12': ['منع تسرب البيانات', 'Data leakage prevention'],
      'A.8.13': ['النسخ الاحتياطي للمعلومات', 'Information backup'],
      'A.8.15': ['التسجيل', 'Logging'],
      'A.8.16': ['أنشطة المراقبة', 'Monitoring activities'],
      'A.8.17': ['مزامنة الساعات', 'Clock synchronization'],
      'A.8.19': ['تثبيت البرمجيات على الأنظمة التشغيلية', 'Installation of software on operational systems'],
      'A.8.20': ['أمن الشبكات', 'Networks security'],
      'A.8.22': ['فصل الشبكات', 'Segregation of networks'],
      'A.8.23': ['ترشيح مواقع الإنترنت', 'Web filtering'],
      'A.8.24': ['استخدام التشفير', 'Use of cryptography'],
      'A.8.25': ['دورة حياة التطوير الآمن', 'Secure development life cycle'],
      'A.8.26': ['متطلبات أمن التطبيقات', 'Application security requirements'],
      'A.8.28': ['البرمجة الآمنة', 'Secure coding'],
      'A.8.29': ['الاختبار الأمني في التطوير والقبول', 'Security testing in development and acceptance']
    }
  },
  {
    id: 'swift', name: 'SWIFT CSCF v2026',
    titles: {
      '1.1': ['حماية بيئة Swift', 'Swift environment protection'],
      '1.2': ['ضبط حسابات نظام التشغيل ذات الصلاحيات الحساسة', 'Operating system privileged account control'],
      '1.4': ['تقييد الوصول إلى الإنترنت', 'Restriction of internet access'],
      '1.5': ['حماية بيئة العميل', 'Customer environment protection'],
      '2.1': ['أمن تدفق البيانات الداخلي', 'Internal data flow security'],
      '2.2': ['التحديثات الأمنية', 'Security updates'],
      '2.3': ['تحصين الأنظمة', 'System hardening'],
      '2.5': ['حماية البيانات المرسلة خارجيا', 'External transmission data protection'],
      '2.7': ['فحص الثغرات', 'Vulnerability scanning'],
      '2.8': ['حماية الأنشطة الحرجة المسندة خارجيا', 'Outsourced critical activity protection'],
      '2.10': ['تحصين التطبيقات', 'Application hardening'],
      '4.1': ['سياسة كلمات المرور', 'Password policy'],
      '4.2': ['المصادقة متعددة العوامل', 'Multi-factor authentication'],
      '5.1': ['التحكم المنطقي في الوصول', 'Logical access control'],
      '6.1': ['الحماية من البرمجيات الخبيثة', 'Malware protection'],
      '6.4': ['التسجيل والمراقبة', 'Logging and monitoring'],
      '6.5': ['كشف التسلل', 'Intrusion detection'],
      '7.1': ['التخطيط للاستجابة للحوادث السيبرانية', 'Cyber incident response planning'],
      '7.2': ['التدريب والتوعية الأمنية', 'Security training and awareness'],
      '7.3': ['اختبار الاختراق', 'Penetration testing']
    }
  },
  {
    id: 'corf', name: 'CBK CORF 1.0',
    titles: {
      '4.5.2': ['التدريب والتوعية', 'Training and Awareness'],
      '5.1.2': ['المبادئ الأساسية للمعمارية الأمنية', 'Security Architecture Core Principles'],
      '5.2.1': ['حوكمة إدارة الأصول', 'Asset Management Governance'],
      '5.2.2': ['تحديد الأصول', 'Assets Identification'],
      '5.2.3': ['تصنيف الأصول ووسمها والتعامل معها', 'Assets Classification, Labelling, and Handling'],
      '5.2.4': ['اقتناء الأصول والاستخدام المقبول والتخلص منها', 'Acquisition, Acceptable Use, and Disposal of Assets'],
      '5.2.5': ['كشف الأصول غير المصرح بها ومراقبتها', 'Detection and Monitoring of Unauthorized Assets'],
      '5.3.1': ['معايير الإعدادات الأمنية', 'Security Configuration Standards'],
      '5.3.2': ['أمن الشبكات', 'Network Security'],
      '5.4.2': ['الوسائط القابلة للإزالة', 'Removable Media'],
      '5.5.1': ['استخدام البريد الإلكتروني', 'Email Usage'],
      '5.5.2': ['أمن البريد الإلكتروني وتخفيف مخاطره', 'Email Security and Risk Mitigation'],
      '5.6.1': ['إدارة الهويات والتحكم في الوصول', 'Identity and Access Control Management'],
      '5.6.2': ['إدارة الوصول عن بعد', 'Remote Access Management'],
      '5.6.3': ['إدارة كلمات المرور', 'Password Management'],
      '5.7.1': ['ضوابط التشفير وإدارة المفاتيح', 'Cryptographic Controls and Key Management'],
      '5.8.1': ['دورة حياة تطوير البرمجيات الآمنة', 'Secure Software Development Lifecycle (SDLC)'],
      '5.8.2': ['أمن التطبيقات', 'Application Security'],
      '5.11.1': ['حماية البيانات', 'Data Protection'],
      '5.12.1': ['التسجيل والمراقبة', 'Logging and Monitoring'],
      '5.12.2': ['الكشف والتحليل', 'Detection and Analysis'],
      '5.12.3': ['الاستجابة والتعافي', 'Response and Recovery'],
      '5.13.1': ['إدارة الثغرات', 'Vulnerability Management'],
      '5.13.2': ['إدارة التحديثات الأمنية', 'Security Patch Management'],
      '6.1.1': ['إدارة مخاطر الأطراف الخارجية', 'Third-Party Risk Management'],
      '6.2.1': ['إدارة مخاطر سلسلة الإمداد', 'Supply Chain Risk Management'],
      '9.1.2': ['إدارة النسخ الاحتياطي والاستعادة', 'Backup and Recovery Management'],
      '9.2.2': ['الاستجابة للأزمات والتواصل', 'Crisis Response and Communication']
    }
  }
];

// The 18 CIS Controls, the checks of each one, and its numbers in the frameworks above
const controls = [
  {
    id: 1, en: 'Inventory and Control of Enterprise Assets', ar: 'جرد أصول المؤسسة ومراقبتها',
    refs: { pci: ['11.2', '12.5'], iso: ['A.5.9'], swift: [], corf: ['5.2.1', '5.2.2', '5.2.5'] },
    checks: [
      { en: 'A detailed inventory of all enterprise assets is kept', ar: 'يوجد جرد مفصل لكل أصول المؤسسة' },
      { en: 'An active discovery tool finds the assets on the network', ar: 'أداة اكتشاف نشطة تحدد الأصول على الشبكة' },
      { en: 'Unauthorized assets are dealt with', ar: 'تعالج الأصول غير المصرح بها' },
      { en: 'DHCP logs are used to update the inventory', ar: 'تستخدم سجلات DHCP في تحديث الجرد' }
    ]
  },
  {
    id: 2, en: 'Inventory and Control of Software Assets', ar: 'جرد الأصول البرمجية ومراقبتها',
    refs: { pci: ['12.5'], iso: ['A.5.9', 'A.8.19'], swift: [], corf: ['5.2.2', '5.3.1'] },
    checks: [
      { en: 'A detailed inventory of licensed software is kept', ar: 'يوجد جرد مفصل للبرمجيات المرخصة' },
      { en: 'Only authorized software is installed', ar: 'لا يثبت من البرمجيات إلا المصرح به' },
      { en: 'Applications run from an allowlist on all assets', ar: 'لا تعمل على الأصول إلا التطبيقات المدرجة في قائمة السماح' }
    ]
  },
  {
    id: 3, en: 'Data Protection', ar: 'حماية البيانات',
    refs: { pci: ['3.2', '3.5', '4.2', '9.4'], iso: ['A.5.12', 'A.8.10', 'A.8.12', 'A.8.24'], swift: ['2.1', '2.5'], corf: ['5.2.3', '5.2.4', '5.4.2', '5.7.1', '5.11.1'] },
    checks: [
      { en: 'There is a process for managing data', ar: 'يوجد إجراء لإدارة البيانات' },
      { en: 'Data at rest is encrypted on all endpoints', ar: 'البيانات المخزنة مشفرة على كل أجهزة المستخدمين' },
      { en: 'Sensitive data is encrypted in transit', ar: 'البيانات الحساسة مشفرة أثناء نقلها' },
      { en: 'A policy classifies data and says how to handle it', ar: 'توجد سياسة لتصنيف البيانات والتعامل معها' }
    ]
  },
  {
    id: 4, en: 'Secure Configuration of Enterprise Assets and Software', ar: 'التهيئة الآمنة للأصول والبرمجيات',
    refs: { pci: ['2.2'], iso: ['A.8.9'], swift: ['2.3', '2.10'], corf: ['5.3.1'] },
    checks: [
      { en: 'There is a secure configuration process', ar: 'يوجد إجراء للتهيئة الآمنة' },
      { en: 'Endpoints lock the session automatically', ar: 'تقفل الجلسات آليا على أجهزة المستخدمين' },
      { en: 'A firewall runs on the servers and is managed', ar: 'على الخوادم جدار حماية تدار قواعده' }
    ]
  },
  {
    id: 5, en: 'Account Management', ar: 'إدارة الحسابات',
    refs: { pci: ['7.2', '8.2', '8.3', '8.6'], iso: ['A.5.16', 'A.5.17', 'A.8.2'], swift: ['1.2', '4.1'], corf: ['5.6.1', '5.6.3'] },
    checks: [
      { en: 'An inventory of accounts is kept', ar: 'يوجد جرد للحسابات' },
      { en: 'Every enterprise asset has a password of its own', ar: 'لكل أصل من أصول المؤسسة كلمة مرور خاصة به' },
      { en: 'Dormant accounts are disabled after 45 days', ar: 'تعطل الحسابات الخاملة بعد 45 يوما' },
      { en: 'Administrator privileges are limited to dedicated accounts', ar: 'صلاحيات مدير النظام مقصورة على حسابات مخصصة لها' }
    ]
  },
  {
    id: 6, en: 'Access Control Management', ar: 'إدارة التحكم في الوصول',
    refs: { pci: ['7.2', '7.3', '8.4'], iso: ['A.5.15', 'A.5.18', 'A.8.5'], swift: ['4.2', '5.1'], corf: ['5.6.1', '5.6.2'] },
    checks: [
      { en: 'There is a process for granting access', ar: 'يوجد إجراء لمنح الصلاحيات' },
      { en: 'There is a process for revoking access', ar: 'يوجد إجراء لإلغاء الصلاحيات' },
      { en: 'Applications exposed to the outside require MFA', ar: 'تشترط التطبيقات المتاحة من خارج المؤسسة المصادقة متعددة العوامل' }
    ]
  },
  {
    id: 7, en: 'Continuous Vulnerability Management', ar: 'الإدارة المستمرة للثغرات',
    refs: { pci: ['6.3', '11.3'], iso: ['A.8.8'], swift: ['2.2', '2.7'], corf: ['5.13.1', '5.13.2'] },
    checks: [
      { en: 'There is a vulnerability management process', ar: 'يوجد إجراء لإدارة الثغرات' },
      { en: 'Operating systems are scanned automatically for vulnerabilities', ar: 'تفحص أنظمة التشغيل آليا بحثا عن الثغرات' },
      { en: 'The vulnerabilities that are found are fixed', ar: 'تعالج الثغرات المكتشفة' },
      { en: 'Applications are scanned automatically for vulnerabilities', ar: 'تفحص التطبيقات آليا بحثا عن الثغرات' }
    ]
  },
  {
    id: 8, en: 'Audit Log Management', ar: 'إدارة سجلات التدقيق',
    refs: { pci: ['10.2', '10.3', '10.4', '10.5', '10.6'], iso: ['A.8.15', 'A.8.17'], swift: ['6.4'], corf: ['5.12.1'] },
    checks: [
      { en: 'There is a process for managing audit logs', ar: 'يوجد إجراء لإدارة سجلات التدقيق' },
      { en: 'Audit logs are collected from all enterprise assets', ar: 'تجمع سجلات التدقيق من كل أصول المؤسسة' },
      { en: 'There is enough storage for the audit logs', ar: 'توجد مساحة كافية لسجلات التدقيق' }
    ]
  },
  {
    id: 9, en: 'Email and Web Browser Protections', ar: 'حماية البريد الإلكتروني ومتصفح الويب',
    refs: { pci: ['5.4'], iso: ['A.5.14', 'A.8.23'], swift: [], corf: ['5.5.1', '5.5.2'] },
    checks: [
      { en: 'Only fully supported browsers and email clients are used', ar: 'لا تستخدم إلا المتصفحات وبرامج البريد المدعومة' },
      { en: 'DNS filtering is in use', ar: 'يستخدم ترشيح أسماء النطاقات (DNS)' },
      { en: 'The email gateway blocks file types that are not needed', ar: 'تحجب بوابة البريد أنواع الملفات غير الضرورية' }
    ]
  },
  {
    id: 10, en: 'Malware Defenses', ar: 'الحماية من البرمجيات الخبيثة',
    refs: { pci: ['5.2', '5.3'], iso: ['A.8.7'], swift: ['6.1'], corf: ['5.3.1', '5.4.2'] },
    checks: [
      { en: 'Anti-malware software is installed and maintained', ar: 'برنامج مكافحة البرمجيات الخبيثة مثبت ومحدث' },
      { en: 'Malware signatures update automatically', ar: 'تحدث بصمات البرمجيات الخبيثة آليا' },
      { en: 'Autorun and autoplay are off for removable media', ar: 'التشغيل التلقائي للوسائط المحمولة معطل' }
    ]
  },
  {
    id: 11, en: 'Data Recovery', ar: 'استعادة البيانات',
    refs: { pci: ['12.10'], iso: ['A.8.13'], swift: [], corf: ['9.1.2'] },
    checks: [
      { en: 'There is a data recovery process', ar: 'يوجد إجراء لاستعادة البيانات' },
      { en: 'Backups run automatically', ar: 'تؤخذ النسخ الاحتياطية آليا' },
      { en: 'Data recovery is tested regularly', ar: 'تختبر استعادة البيانات بانتظام' }
    ]
  },
  {
    id: 12, en: 'Network Infrastructure Management', ar: 'إدارة البنية التحتية للشبكة',
    refs: { pci: ['1.2', '1.3', '1.4'], iso: ['A.8.20', 'A.8.22'], swift: ['1.1', '1.4', '1.5'], corf: ['5.1.2', '5.3.2'] },
    checks: [
      { en: 'Network infrastructure is up to date', ar: 'أجهزة الشبكة محدثة' },
      { en: 'The network follows a secure architecture', ar: 'للشبكة معمارية آمنة' },
      { en: 'Network infrastructure is managed securely', ar: 'تدار أجهزة الشبكة بطريقة آمنة' }
    ]
  },
  {
    id: 13, en: 'Network Monitoring and Defense', ar: 'مراقبة الشبكة والدفاع عنها',
    refs: { pci: ['10.4', '11.5'], iso: ['A.8.16', 'A.8.22'], swift: ['6.4', '6.5'], corf: ['5.3.2', '5.12.2'] },
    checks: [
      { en: 'Security alerts are collected in one place', ar: 'تجمع التنبيهات الأمنية في مكان واحد' },
      { en: 'A network intrusion detection system is in use', ar: 'يستخدم نظام لكشف التسلل على الشبكة' },
      { en: 'Traffic between network segments is filtered', ar: 'ترشح الحركة بين أجزاء الشبكة' }
    ]
  },
  {
    id: 14, en: 'Security Awareness and Skills Training', ar: 'التوعية الأمنية والتدريب على المهارات',
    refs: { pci: ['12.6'], iso: ['A.6.3'], swift: ['7.2'], corf: ['4.5.2'] },
    checks: [
      { en: 'There is a security awareness program', ar: 'يوجد برنامج للتوعية الأمنية' },
      { en: 'Staff are trained to recognize social engineering', ar: 'يتدرب العاملون على كشف الهندسة الاجتماعية' },
      { en: 'Staff are trained on good authentication practice', ar: 'يتدرب العاملون على المصادقة السليمة' }
    ]
  },
  {
    id: 15, en: 'Service Provider Management', ar: 'إدارة مقدمي الخدمات',
    refs: { pci: ['12.8'], iso: ['A.5.19', 'A.5.20', 'A.5.22'], swift: ['2.8'], corf: ['6.1.1', '6.2.1'] },
    checks: [
      { en: 'An inventory of service providers is kept', ar: 'يوجد جرد لمقدمي الخدمات' },
      { en: 'There is a policy for managing service providers', ar: 'توجد سياسة لإدارة مقدمي الخدمات' },
      { en: 'Service providers are classified by risk', ar: 'يصنف مقدمو الخدمات بحسب المخاطر' }
    ]
  },
  {
    id: 16, en: 'Application Software Security', ar: 'أمن برمجيات التطبيقات',
    refs: { pci: ['6.2', '6.4'], iso: ['A.8.25', 'A.8.26', 'A.8.28', 'A.8.29'], swift: [], corf: ['5.8.1', '5.8.2'] },
    checks: [
      { en: 'There is a secure application development process', ar: 'يوجد إجراء للتطوير الآمن للتطبيقات' },
      { en: 'The security of applications is tested', ar: 'يختبر أمن التطبيقات' },
      { en: 'Builds use the security features of current compilers and linkers', ar: 'خصائص الأمان مفعلة في أدوات بناء البرامج (compiler وlinker)' }
    ]
  },
  {
    id: 17, en: 'Incident Response Management', ar: 'إدارة الاستجابة للحوادث',
    refs: { pci: ['12.10'], iso: ['A.5.24', 'A.5.26', 'A.5.27', 'A.6.8'], swift: ['7.1'], corf: ['5.12.3', '9.2.2'] },
    checks: [
      { en: 'Someone is named to manage incidents', ar: 'لإدارة الحوادث مسؤول محدد' },
      { en: 'There is an incident response process', ar: 'يوجد إجراء للاستجابة للحوادث' },
      { en: 'Incident response is exercised regularly', ar: 'تجرى تمارين دورية على الاستجابة للحوادث' }
    ]
  },
  {
    id: 18, en: 'Penetration Testing', ar: 'اختبار الاختراق',
    refs: { pci: ['11.4'], iso: ['A.8.8', 'A.8.29'], swift: ['7.3'], corf: ['5.8.2', '5.13.1'] },
    checks: [
      { en: 'There is a penetration testing program', ar: 'يوجد برنامج لاختبار الاختراق' },
      { en: 'External penetration tests are carried out periodically', ar: 'تجرى اختبارات اختراق خارجية دورية' },
      { en: 'Internal penetration tests are carried out periodically', ar: 'تجرى اختبارات اختراق داخلية دورية' },
      { en: 'What the penetration tests find is fixed', ar: 'تعالج نتائج اختبارات الاختراق' }
    ]
  }
];
