// The frameworks the controls are compared with. The numbers are those of the edition named here.
const frameworks = [
  { id: 'pci', name: 'PCI DSS 3.2.1' },
  { id: 'iso', name: 'ISO/IEC 27001:2013' }
];

// The 18 CIS Controls, the checks of each one, and its numbers in the frameworks above
const controls = [
  {
    id: 1, en: 'Inventory and Control of Enterprise Assets', ar: 'جرد أصول المؤسسة ومراقبتها',
    refs: { pci: ['2.4', '9.9', '11.1'], iso: ['A.8.1', 'A.8.2'] },
    checks: [
      { en: 'A detailed inventory of all enterprise assets is kept', ar: 'يوجد جرد مفصل لكل أصول المؤسسة' },
      { en: 'An active discovery tool finds the assets on the network', ar: 'أداة اكتشاف نشطة تحدد الأصول على الشبكة' },
      { en: 'Unauthorized assets are dealt with', ar: 'تعالج الأصول غير المصرح بها' },
      { en: 'DHCP logs are used to update the inventory', ar: 'يحدث الجرد من سجلات DHCP' }
    ]
  },
  {
    id: 2, en: 'Inventory and Control of Software Assets', ar: 'جرد الأصول البرمجية ومراقبتها',
    refs: { pci: ['2.4', '6.2'], iso: ['A.8.1', 'A.12.5'] },
    checks: [
      { en: 'A detailed inventory of licensed software is kept', ar: 'يوجد جرد مفصل للبرمجيات المرخصة' },
      { en: 'Only authorized software is installed', ar: 'لا يثبت من البرمجيات إلا المصرح به' },
      { en: 'Applications run from an allowlist on all assets', ar: 'تعمل التطبيقات من قائمة سماح على كل الأصول' }
    ]
  },
  {
    id: 3, en: 'Data Protection', ar: 'حماية البيانات',
    refs: { pci: ['3.4', '4.1', '9.5'], iso: ['A.8.2', 'A.10.1', 'A.13.2'] },
    checks: [
      { en: 'There is a process for managing data', ar: 'يوجد إجراء لإدارة البيانات' },
      { en: 'Data at rest is encrypted on all endpoints', ar: 'البيانات المخزنة مشفرة على كل أجهزة المستخدمين' },
      { en: 'Sensitive data is encrypted in transit', ar: 'البيانات الحساسة مشفرة أثناء نقلها' },
      { en: 'A policy classifies data and says how to handle it', ar: 'توجد سياسة لتصنيف البيانات والتعامل معها' }
    ]
  },
  {
    id: 4, en: 'Secure Configuration of Enterprise Assets and Software', ar: 'التهيئة الآمنة للأصول والبرمجيات',
    refs: { pci: ['2.1', '2.2', '2.3'], iso: ['A.12.1', 'A.14.2'] },
    checks: [
      { en: 'There is a secure configuration process', ar: 'يوجد إجراء للتهيئة الآمنة' },
      { en: 'Endpoints lock the session automatically', ar: 'تقفل الجلسات آليا على أجهزة المستخدمين' },
      { en: 'A firewall runs on the servers and is managed', ar: 'يعمل جدار حماية على الخوادم ويدار' }
    ]
  },
  {
    id: 5, en: 'Account Management', ar: 'إدارة الحسابات',
    refs: { pci: ['7.1', '7.2', '8.1'], iso: ['A.9.2', 'A.9.4'] },
    checks: [
      { en: 'An inventory of accounts is kept', ar: 'يوجد جرد للحسابات' },
      { en: 'Every enterprise asset has a password of its own', ar: 'لكل أصل من أصول المؤسسة كلمة مرور خاصة به' },
      { en: 'Dormant accounts are disabled after 45 days', ar: 'تعطل الحسابات الخاملة بعد 45 يوما' },
      { en: 'Administrator privileges are limited to dedicated accounts', ar: 'صلاحيات مدير النظام مقصورة على حسابات مخصصة لها' }
    ]
  },
  {
    id: 6, en: 'Access Control Management', ar: 'إدارة التحكم في الوصول',
    refs: { pci: ['7.1', '7.2', '7.3'], iso: ['A.9.1', 'A.9.2', 'A.9.4'] },
    checks: [
      { en: 'There is a process for granting access', ar: 'يوجد إجراء لمنح الصلاحيات' },
      { en: 'There is a process for revoking access', ar: 'يوجد إجراء لإلغاء الصلاحيات' },
      { en: 'Applications exposed to the outside require MFA', ar: 'تشترط التطبيقات المتاحة من خارج المؤسسة المصادقة متعددة العوامل' }
    ]
  },
  {
    id: 7, en: 'Continuous Vulnerability Management', ar: 'الإدارة المستمرة للثغرات',
    refs: { pci: ['5.1', '5.2', '6.1', '11.2'], iso: ['A.12.6', 'A.14.2'] },
    checks: [
      { en: 'There is a vulnerability management process', ar: 'يوجد إجراء لإدارة الثغرات' },
      { en: 'Operating systems are scanned automatically for vulnerabilities', ar: 'تفحص أنظمة التشغيل آليا بحثا عن الثغرات' },
      { en: 'The vulnerabilities that are found are fixed', ar: 'تعالج الثغرات المكتشفة' },
      { en: 'Applications are scanned automatically for vulnerabilities', ar: 'تفحص التطبيقات آليا بحثا عن الثغرات' }
    ]
  },
  {
    id: 8, en: 'Audit Log Management', ar: 'إدارة سجلات التدقيق',
    refs: { pci: ['10.1', '10.2', '10.3', '10.5'], iso: ['A.12.4'] },
    checks: [
      { en: 'There is a process for managing audit logs', ar: 'يوجد إجراء لإدارة سجلات التدقيق' },
      { en: 'Audit logs are collected from all enterprise assets', ar: 'تجمع سجلات التدقيق من كل أصول المؤسسة' },
      { en: 'There is enough storage for the audit logs', ar: 'توجد مساحة كافية لسجلات التدقيق' }
    ]
  },
  {
    id: 9, en: 'Email and Web Browser Protections', ar: 'حماية البريد الإلكتروني ومتصفح الويب',
    refs: { pci: ['5.1'], iso: ['A.13.1', 'A.13.2'] },
    checks: [
      { en: 'Only fully supported browsers and email clients are used', ar: 'لا تستخدم إلا المتصفحات وبرامج البريد المدعومة' },
      { en: 'DNS filtering is in use', ar: 'يستخدم ترشيح أسماء النطاقات (DNS)' },
      { en: 'The email gateway blocks file types that are not needed', ar: 'تحجب بوابة البريد أنواع الملفات غير الضرورية' }
    ]
  },
  {
    id: 10, en: 'Malware Defenses', ar: 'الحماية من البرمجيات الخبيثة',
    refs: { pci: ['5.1', '5.2', '5.3'], iso: ['A.12.2'] },
    checks: [
      { en: 'Anti-malware software is installed and maintained', ar: 'برنامج مكافحة البرمجيات الخبيثة مثبت ويحدث' },
      { en: 'Malware signatures update automatically', ar: 'تحدث بصمات البرمجيات الخبيثة آليا' },
      { en: 'Autorun and autoplay are off for removable media', ar: 'التشغيل التلقائي للوسائط المحمولة معطل' }
    ]
  },
  {
    id: 11, en: 'Data Recovery', ar: 'استعادة البيانات',
    refs: { pci: ['9.5', '12.10'], iso: ['A.12.3', 'A.17.1'] },
    checks: [
      { en: 'There is a data recovery process', ar: 'يوجد إجراء لاستعادة البيانات' },
      { en: 'Backups run automatically', ar: 'تؤخذ النسخ الاحتياطية آليا' },
      { en: 'Data recovery is tested regularly', ar: 'تختبر استعادة البيانات بانتظام' }
    ]
  },
  {
    id: 12, en: 'Network Infrastructure Management', ar: 'إدارة البنية التحتية للشبكة',
    refs: { pci: ['1.1', '1.2', '1.3', '2.2'], iso: ['A.13.1'] },
    checks: [
      { en: 'Network infrastructure is up to date', ar: 'أجهزة الشبكة محدثة' },
      { en: 'The network follows a secure architecture', ar: 'للشبكة معمارية آمنة' },
      { en: 'Network infrastructure is managed securely', ar: 'تدار أجهزة الشبكة بطريقة آمنة' }
    ]
  },
  {
    id: 13, en: 'Network Monitoring and Defense', ar: 'مراقبة الشبكة والدفاع عنها',
    refs: { pci: ['10.6', '11.4'], iso: ['A.12.4', 'A.13.1'] },
    checks: [
      { en: 'Security alerts come together in one place', ar: 'تجمع التنبيهات الأمنية في مكان واحد' },
      { en: 'A network intrusion detection system is in use', ar: 'يستخدم نظام لكشف التسلل على الشبكة' },
      { en: 'Traffic between network segments is filtered', ar: 'ترشح الحركة بين أجزاء الشبكة' }
    ]
  },
  {
    id: 14, en: 'Security Awareness and Skills Training', ar: 'التوعية الأمنية والتدريب على المهارات',
    refs: { pci: ['12.6'], iso: ['A.7.2'] },
    checks: [
      { en: 'There is a security awareness program', ar: 'يوجد برنامج للتوعية الأمنية' },
      { en: 'Staff are trained to recognize social engineering', ar: 'يتدرب العاملون على التعرف على الهندسة الاجتماعية' },
      { en: 'Staff are trained on good authentication practice', ar: 'يتدرب العاملون على المصادقة السليمة' }
    ]
  },
  {
    id: 15, en: 'Service Provider Management', ar: 'إدارة مقدمي الخدمات',
    refs: { pci: ['12.8', '12.9'], iso: ['A.15.1', 'A.15.2'] },
    checks: [
      { en: 'An inventory of service providers is kept', ar: 'يوجد جرد لمقدمي الخدمات' },
      { en: 'There is a policy for managing service providers', ar: 'توجد سياسة لإدارة مقدمي الخدمات' },
      { en: 'Service providers are classified by risk', ar: 'يصنف مقدمو الخدمات بحسب المخاطر' }
    ]
  },
  {
    id: 16, en: 'Application Software Security', ar: 'أمن برمجيات التطبيقات',
    refs: { pci: ['6.3', '6.5', '6.6'], iso: ['A.14.1', 'A.14.2'] },
    checks: [
      { en: 'There is a secure application development process', ar: 'يوجد إجراء للتطوير الآمن للتطبيقات' },
      { en: 'The security of applications is tested', ar: 'يختبر أمن التطبيقات' },
      { en: 'Builds use the security features of current compilers and linkers', ar: 'تفعل خصائص الأمان في أدوات بناء البرامج (compiler وlinker)' }
    ]
  },
  {
    id: 17, en: 'Incident Response Management', ar: 'إدارة الاستجابة للحوادث',
    refs: { pci: ['12.10'], iso: ['A.16.1'] },
    checks: [
      { en: 'Someone is named to manage incidents', ar: 'يوجد من كلف بإدارة الحوادث' },
      { en: 'There is an incident response process', ar: 'يوجد إجراء للاستجابة للحوادث' },
      { en: 'Incident response is exercised regularly', ar: 'تجرى تمارين دورية على الاستجابة للحوادث' }
    ]
  },
  {
    id: 18, en: 'Penetration Testing', ar: 'اختبار الاختراق',
    refs: { pci: ['11.3'], iso: ['A.14.2', 'A.18.2'] },
    checks: [
      { en: 'There is a penetration testing program', ar: 'يوجد برنامج لاختبار الاختراق' },
      { en: 'External penetration tests are carried out periodically', ar: 'تجرى اختبارات اختراق خارجية دورية' },
      { en: 'Internal penetration tests are carried out periodically', ar: 'تجرى اختبارات اختراق داخلية دورية' },
      { en: 'What the penetration tests find is fixed', ar: 'تعالج نتائج اختبارات الاختراق' }
    ]
  }
];
