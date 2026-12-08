(() => {
  'use strict';

  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/moewvbge';
  const TERMS_VERSION = '2026.1';

  const DEPARTMENT_OPTIONS = [
    'Engineering & Technology',
    'Artificial Intelligence & Research',
    'Product & Design',
    'Operations & Strategy',
    'Business & Partnerships',
    'Marketing & Communications',
  ];

  const POSITION_OPTIONS = [
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full-Stack Developer',
    'AI / ML Engineer',
    'Research Intern',
    'UI/UX Designer',
    'Product Analyst',
    'Operations Associate',
    'Technical Intern',
  ];

  const ACADEMIC_PROFESSIONAL_STATUS_OPTIONS = [
    'Undergraduate Student',
    'Postgraduate Student',
    'Recent Graduate',
    'Working Professional',
    'Independent / Freelancer',
  ];

  const EXPERIENCE_LEVEL_OPTIONS = ['Fresher', 'Experienced'];

  const GENDER_OPTIONS = [
    'Prefer not to say',
    'Male',
    'Female',
    'Non-binary',
  ];

  const SKILL_OPTIONS = [
    'TypeScript / JavaScript',
    'React / Next.js',
    'HTML / CSS / Tailwind CSS',
    'Node.js / Express',
    'Python',
    'Java',
    'C / C++',
    'Firebase / Cloud Services',
    'SQL / NoSQL Databases',
    'REST APIs / Backend Systems',
    'AI / Machine Learning',
    'Data Analysis',
    'UI / UX Design (Figma)',
    'Git / GitHub',
    'Cybersecurity',
    'Mobile App Development',
    'Testing / QA',
    'Communication & Teamwork',
  ];

  const TERMS_INTRO =
    'By submitting an application to VYRONIX LABS, you acknowledge that you have read, understood and agreed to the following Terms & Conditions.';

  const TERMS_AND_CONDITIONS = [
    {
      number: 1,
      title: 'Accuracy of Information',
      content:
        'Applicants must provide accurate, complete and truthful personal, educational and professional information. Any false, misleading or incomplete information may result in disqualification.',
    },
    {
      number: 2,
      title: 'Eligibility and Application',
      content:
        'Applicants are responsible for ensuring that they meet the requirements of the position for which they are applying. Submission of an application does not guarantee shortlisting, selection or employment.',
    },
    {
      number: 3,
      title: 'Verification of Documents',
      content:
        'VYRONIX LABS reserves the right to verify the authenticity of submitted resumes, educational qualifications, certificates, work experience and other relevant documents.',
    },
    {
      number: 4,
      title: 'Recruitment and Selection',
      content:
        'All applications will be reviewed by authorized representatives of VYRONIX LABS. The company reserves the right to shortlist, reject or discontinue consideration of any application based on its recruitment requirements and evaluation criteria.',
    },
    {
      number: 5,
      title: 'No Guarantee of Employment',
      content:
        'Submitting an application, participating in a recruitment process or receiving a positive response does not constitute an employment agreement or guarantee of appointment. Any employment or internship offer will be communicated separately in writing.',
    },
    {
      number: 6,
      title: 'Confidentiality',
      content:
        'Applicants must not upload or disclose confidential, proprietary or restricted information belonging to previous employers, clients, educational institutions or other third parties.',
    },
    {
      number: 7,
      title: 'Personal Information and Data Privacy',
      content:
        'Information collected through the application form will be used for recruitment evaluation, applicant communication and related administrative purposes. VYRONIX LABS will handle applicant information in accordance with its applicable privacy practices and legal obligations.',
    },
    {
      number: 8,
      title: 'Communication',
      content:
        'Applicants are responsible for providing valid email addresses and contact numbers. VYRONIX LABS may use the contact information provided to communicate regarding the application and recruitment process.',
    },
    {
      number: 9,
      title: 'Application Withdrawal',
      content:
        'Applicants may request withdrawal of their application by contacting the authorized representatives of VYRONIX LABS.',
    },
    {
      number: 10,
      title: 'Rejection and Disqualification',
      content:
        'VYRONIX LABS reserves the right to reject or disqualify an application in cases involving false information, forged documents, misrepresentation, failure to meet relevant requirements or other legitimate recruitment-related reasons.',
    },
    {
      number: 11,
      title: 'Intellectual Property and Submitted Materials',
      content:
        'Applicants retain ownership of their original work and materials. By submitting application documents, applicants authorize VYRONIX LABS to review and use those materials solely for evaluating their application and related recruitment purposes.',
    },
    {
      number: 12,
      title: 'Amendments',
      content:
        'VYRONIX LABS reserves the right to update these Terms & Conditions when necessary. The applicable version will be presented to applicants at the time of submission.',
    },
    {
      number: 13,
      title: 'Acceptance and Consent',
      content:
        'By selecting the mandatory acceptance checkboxes and submitting the application, you confirm that:',
      bullets: [
        'You have read and understood these Terms & Conditions.',
        'All information and documents submitted by you are genuine and accurate.',
        'You authorize VYRONIX LABS to process your information for recruitment-related purposes.',
        'You understand that submission does not guarantee selection or employment.',
      ],
    },
  ];

  // State
  const state = {
    experienceLevel: '',
    skills: [],
    isSubmitting: false,
    isTermsExpanded: false,
    hasAutoOpenedTerms: false,
    emailTouched: false,
    phoneTouched: false,
    submissionToken: createSubmissionToken(),
  };

  // DOM References
  const formView = document.getElementById('formView');
  const successView = document.getElementById('successView');
  const form = document.getElementById('applicationForm');

  const fullLegalNameInput = document.getElementById('fullLegalName');
  const emailInput = document.getElementById('emailAddress');
  const mobileInput = document.getElementById('mobileNumber');
  const dobInput = document.getElementById('dateOfBirth');
  const genderSelect = document.getElementById('gender');

  const positionSelect = document.getElementById('positionApplyingFor');
  const departmentSelect = document.getElementById('department');
  const eduInput = document.getElementById('currentEducationalQualification');
  const institutionInput = document.getElementById('institutionUniversityName');
  const statusSelect = document.getElementById('currentAcademicProfessionalStatus');
  const experienceGroup = document.getElementById('experienceLevelGroup');

  const skillsGrid = document.getElementById('skillsGrid');
  const skillsHint = document.getElementById('skillsHint');

  const linkedinInput = document.getElementById('linkedinProfile');
  const githubInput = document.getElementById('githubProfile');
  const portfolioInput = document.getElementById('portfolioWebsite');
  const otherLinksInput = document.getElementById('otherRelevantLinks');

  const termsSection = document.getElementById('terms-and-conditions');
  const toggleTermsBtn = document.getElementById('toggleTermsBtn');
  const toggleTermsLabel = document.getElementById('toggleTermsLabel');
  const toggleTermsChevron = document.getElementById('toggleTermsChevron');
  const mandatoryReadingBadge = document.getElementById('mandatoryReadingBadge');
  const termsAccordionPanel = document.getElementById('termsAccordionPanel');
  const termsInlineList = document.getElementById('termsInlineList');

  const termsModal = document.getElementById('termsModal');
  const termsModalList = document.getElementById('termsModalList');
  const openTermsModalBtn = document.getElementById('openTermsModalBtn');
  const closeTermsModalX = document.getElementById('closeTermsModalX');
  const closeTermsModalBtn = document.getElementById('closeTermsModalBtn');

  const declarationsSection = document.getElementById('declarationsSection');
  const agreedCheckbox = document.getElementById('agreedToTerms');
  const accuracyCheckbox = document.getElementById('confirmedAccuracy');
  const consentCheckbox = document.getElementById('consentedToProcessing');

  const progressCount = document.getElementById('progressCount');
  const progressFill = document.getElementById('progressFill');

  const submitErrorBanner = document.getElementById('submitErrorBanner');
  const submitErrorMessage = document.getElementById('submitErrorMessage');
  const submitBtn = document.getElementById('submitBtn');
  const submitBtnText = document.getElementById('submitBtnText');
  const submitIconSend = document.getElementById('submitIconSend');
  const submitIconSpinner = document.getElementById('submitIconSpinner');

  const doneBtn = document.getElementById('doneBtn');

  // Utilities
  function createSubmissionToken() {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  function generateApplicationId() {
    const now = new Date();
    const datePart = [
      now.getUTCFullYear(),
      String(now.getUTCMonth() + 1).padStart(2, '0'),
      String(now.getUTCDate()).padStart(2, '0'),
    ].join('');
    const bytes = new Uint8Array(3);
    crypto.getRandomValues(bytes);
    const randomPart = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
    return `VYX-${datePart}-${randomPart}`;
  }

  function isValidEmail(email) {
    const trimmed = email.trim();
    if (!trimmed || trimmed.length > 254 || trimmed.includes('..')) return false;
    return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/.test(
      trimmed,
    );
  }

  function isValidPhoneNumber(phone) {
    return /^\d{10}$/.test(phone.trim());
  }

  function isValidUrl(url) {
    const trimmed = url.trim();
    if (!trimmed) return true;
    try {
      const parsed = new URL(trimmed);
      return (
        (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
        parsed.hostname.includes('.')
      );
    } catch {
      return false;
    }
  }

  function checkSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  }

  function alertIconSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>';
  }

  // Populate Configurable Controls
  function populateSelect(selectEl, options) {
    options.forEach((opt) => {
      const option = document.createElement('option');
      option.value = opt;
      option.textContent = opt;
      selectEl.appendChild(option);
    });
  }

  function renderExperiencePills() {
    experienceGroup.innerHTML = '';
    EXPERIENCE_LEVEL_OPTIONS.forEach((opt) => {
      const label = document.createElement('label');
      label.className = 'radio-pill';
      if (state.experienceLevel === opt) label.classList.add('selected');

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'experienceLevel';
      input.value = opt;
      input.className = 'sr-only';
      input.checked = state.experienceLevel === opt;

      input.addEventListener('change', () => {
        state.experienceLevel = opt;
        renderExperiencePills();
        clearFieldError('experienceLevel');
        updateProgress();
      });

      const span = document.createElement('span');
      span.textContent = opt;

      label.appendChild(input);
      label.appendChild(span);
      experienceGroup.appendChild(label);
    });
  }

  function renderSkillsGrid() {
    skillsGrid.innerHTML = '';
    SKILL_OPTIONS.forEach((skill) => {
      const checked = state.skills.includes(skill);
      const label = document.createElement('label');
      label.className = `skill-item${checked ? ' checked' : ''}`;

      const input = document.createElement('input');
      input.type = 'checkbox';
      input.className = 'sr-only';
      input.checked = checked;

      input.addEventListener('change', () => {
        if (state.skills.includes(skill)) {
          state.skills = state.skills.filter((s) => s !== skill);
        } else {
          state.skills = [...state.skills, skill];
        }
        renderSkillsGrid();
        clearFieldError('skills');
        updateProgress();
      });

      const box = document.createElement('span');
      box.className = `custom-checkbox-box${checked ? ' checked' : ''}`;
      if (checked) box.innerHTML = checkSvg();

      const text = document.createElement('span');
      text.textContent = skill;
      text.style.lineHeight = '1.375';

      label.appendChild(input);
      label.appendChild(box);
      label.appendChild(text);
      skillsGrid.appendChild(label);
    });

    if (state.skills.length > 0) {
      skillsHint.textContent = `${state.skills.length} skill${state.skills.length === 1 ? '' : 's'} selected`;
    } else {
      skillsHint.textContent = 'Select at least one skill';
    }
  }

  function createTermsClauseElement(clause) {
    const card = document.createElement('div');
    card.className = 'clause-card';

    const title = document.createElement('h4');
    title.className = 'clause-title';
    title.textContent = `${clause.number}. ${clause.title}`;
    card.appendChild(title);

    const body = document.createElement('p');
    body.className = 'clause-body';
    body.textContent = clause.content;
    card.appendChild(body);

    if (clause.bullets && clause.bullets.length > 0) {
      const ul = document.createElement('ul');
      ul.className = 'clause-bullets';
      clause.bullets.forEach((b) => {
        const li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    return card;
  }

  function createTermsFooterElement() {
    const footer = document.createElement('div');
    footer.className = 'terms-doc-footer';
    footer.innerHTML = `
      <p class="terms-doc-company">VYRONIX LABS</p>
      <div class="terms-doc-leaders">
        <span>FOUNDER: SUVAJIT SAHA</span>
        <span>CO-FOUNDER: SWASTIK PAUL</span>
      </div>
      <p class="terms-doc-note">Official Recruitment Application Terms &amp; Conditions.</p>
    `;
    return footer;
  }

  function renderTerms() {
    termsInlineList.innerHTML = '';
    TERMS_AND_CONDITIONS.forEach((c) => {
      termsInlineList.appendChild(createTermsClauseElement(c));
    });
    termsInlineList.appendChild(createTermsFooterElement());

    termsModalList.innerHTML = '';
    const introP = document.createElement('p');
    introP.style.fontSize = '0.875rem';
    introP.style.lineHeight = '1.625';
    introP.style.color = 'var(--graphite)';
    introP.textContent = TERMS_INTRO;
    termsModalList.appendChild(introP);

    TERMS_AND_CONDITIONS.forEach((c) => {
      termsModalList.appendChild(createTermsClauseElement(c));
    });
    termsModalList.appendChild(createTermsFooterElement());
  }

  // Error Display Helpers
  function setFieldError(fieldId, message) {
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (errorEl) {
      errorEl.innerHTML = `${alertIconSvg()}<span>${message}</span>`;
      errorEl.classList.remove('hidden');
    }

    const inputEl = document.getElementById(fieldId);
    if (inputEl) inputEl.classList.add('input-error');

    if (fieldId === 'experienceLevel') {
      experienceGroup.classList.add('input-error');
    }
    if (fieldId === 'declarations') {
      declarationsSection.classList.add('has-error-border');
    }
    if (fieldId === 'emailAddress') {
      document.getElementById('hint-emailAddress')?.classList.add('hidden');
    }
    if (fieldId === 'mobileNumber') {
      document.getElementById('hint-mobileNumber')?.classList.add('hidden');
    }
  }

  function clearFieldError(fieldId) {
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (errorEl) {
      errorEl.innerHTML = '';
      errorEl.classList.add('hidden');
    }

    const inputEl = document.getElementById(fieldId);
    if (inputEl) inputEl.classList.remove('input-error');

    if (fieldId === 'experienceLevel') {
      experienceGroup.classList.remove('input-error');
    }
    if (fieldId === 'declarations') {
      declarationsSection.classList.remove('has-error-border');
    }
    if (fieldId === 'mobileNumber') {
      document.getElementById('hint-mobileNumber')?.classList.remove('hidden');
    }
  }

  function clearAllErrors() {
    [
      'fullLegalName',
      'emailAddress',
      'mobileNumber',
      'dateOfBirth',
      'gender',
      'positionApplyingFor',
      'department',
      'currentEducationalQualification',
      'institutionUniversityName',
      'currentAcademicProfessionalStatus',
      'experienceLevel',
      'skills',
      'linkedinProfile',
      'githubProfile',
      'portfolioWebsite',
      'otherRelevantLinks',
      'declarations',
    ].forEach(clearFieldError);
    submitErrorBanner.classList.add('hidden');
  }

  // Progress Bar
  function updateProgress() {
    const checks = [
      Boolean(fullLegalNameInput.value.trim()),
      Boolean(emailInput.value.trim()),
      Boolean(mobileInput.value.trim()),
      Boolean(dobInput.value.trim()),
      Boolean(genderSelect.value.trim()),
      Boolean(positionSelect.value.trim()),
      Boolean(departmentSelect.value.trim()),
      Boolean(eduInput.value.trim()),
      Boolean(statusSelect.value.trim()),
      Boolean(state.experienceLevel),
      state.skills.length > 0,
      Boolean(githubInput.value.trim()),
      agreedCheckbox.checked && accuracyCheckbox.checked && consentCheckbox.checked,
    ];

    const completed = checks.filter(Boolean).length;
    const percent = Math.round((completed / checks.length) * 100);
    progressCount.textContent = `${percent}% (${completed}/${checks.length} required)`;
    progressFill.style.width = `${percent}%`;
  }

  // Terms Accordion & Modal
  function setTermsExpanded(expanded) {
    state.isTermsExpanded = expanded;
    toggleTermsBtn.setAttribute('aria-expanded', String(expanded));
    toggleTermsLabel.textContent = expanded ? 'Collapse Terms' : 'Read Inline';
    toggleTermsChevron.classList.toggle('rotated', expanded);
    mandatoryReadingBadge.classList.toggle('hidden', !expanded);

    if (expanded) {
      termsAccordionPanel.style.maxHeight = `${termsAccordionPanel.scrollHeight + 40}px`;
      termsAccordionPanel.style.opacity = '1';
    } else {
      termsAccordionPanel.style.maxHeight = '0px';
      termsAccordionPanel.style.opacity = '0';
    }
  }

  function openTermsModal() {
    termsModal.classList.remove('hidden');
  }

  function closeTermsModal() {
    termsModal.classList.add('hidden');
  }

  // Sync Declarations Checkbox Visuals
  function syncDeclarationBoxes() {
    [
      { cb: agreedCheckbox, boxId: 'box-agreedToTerms', key: 'agreedToTerms' },
      { cb: accuracyCheckbox, boxId: 'box-confirmedAccuracy', key: 'confirmedAccuracy' },
      { cb: consentCheckbox, boxId: 'box-consentedToProcessing', key: 'consentedToProcessing' },
    ].forEach(({ cb, boxId, key }) => {
      const box = document.getElementById(boxId);
      const label = document.querySelector(`[data-decl-label="${key}"]`);
      if (cb.checked) {
        box.classList.add('checked');
        box.innerHTML = checkSvg();
        label?.classList.add('checked');
      } else {
        box.classList.remove('checked');
        box.innerHTML = '';
        label?.classList.remove('checked');
      }
    });

    if (agreedCheckbox.checked && accuracyCheckbox.checked && consentCheckbox.checked) {
      clearFieldError('declarations');
    }
    updateProgress();
  }

  // Validation
  function validateForm() {
    const errors = {};

    const fullName = fullLegalNameInput.value.trim();
    if (!fullName) {
      errors.fullLegalName = 'Full Legal Name is required.';
    } else if (fullName.length < 2) {
      errors.fullLegalName = 'Please enter your full legal name.';
    }

    const email = emailInput.value.trim();
    if (!email) {
      errors.emailAddress = 'Email Address is required.';
    } else if (!isValidEmail(email)) {
      errors.emailAddress = 'Please enter a valid email address (e.g., name@domain.com).';
    }

    const mobile = mobileInput.value.trim();
    if (!mobile) {
      errors.mobileNumber = 'Mobile Number is required.';
    } else if (!isValidPhoneNumber(mobile)) {
      errors.mobileNumber = 'Mobile Number must be exactly 10 digits.';
    }

    const dobVal = dobInput.value.trim();
    if (!dobVal) {
      errors.dateOfBirth = 'Date of Birth is required.';
    } else {
      const dobDate = new Date(dobVal);
      if (Number.isNaN(dobDate.getTime()) || dobDate > new Date()) {
        errors.dateOfBirth = 'Please enter a valid date of birth in the past.';
      }
    }

    if (!genderSelect.value.trim()) {
      errors.gender = 'Please select your gender.';
    }

    if (!positionSelect.value.trim()) {
      errors.positionApplyingFor = 'Please select the position you are applying for.';
    }

    if (!departmentSelect.value.trim()) {
      errors.department = 'Please select a department.';
    }

    if (!eduInput.value.trim()) {
      errors.currentEducationalQualification =
        'Current Educational Qualification is required.';
    }

    if (!statusSelect.value.trim()) {
      errors.currentAcademicProfessionalStatus =
        'Current Academic / Professional Status is required.';
    }

    if (!state.experienceLevel) {
      errors.experienceLevel = 'Please select your experience level.';
    }

    if (state.skills.length === 0) {
      errors.skills = 'Please select at least one skill.';
    }

    if (linkedinInput.value.trim() && !isValidUrl(linkedinInput.value)) {
      errors.linkedinProfile =
        'Please enter a valid LinkedIn URL starting with https:// or http://.';
    }

    if (!githubInput.value.trim()) {
      errors.githubProfile = 'GitHub Profile URL is required.';
    } else if (!isValidUrl(githubInput.value)) {
      errors.githubProfile =
        'Please enter a valid GitHub URL starting with https:// or http://.';
    }

    if (portfolioInput.value.trim() && !isValidUrl(portfolioInput.value)) {
      errors.portfolioWebsite =
        'Please enter a valid Portfolio URL starting with https:// or http://.';
    }

    if (otherLinksInput.value.trim() && !isValidUrl(otherLinksInput.value)) {
      errors.otherRelevantLinks =
        'Please enter a valid URL starting with https:// or http://.';
    }

    if (
      !agreedCheckbox.checked ||
      !accuracyCheckbox.checked ||
      !consentCheckbox.checked
    ) {
      errors.declarations =
        'You must accept all three mandatory declarations before submitting your application.';
    }

    return errors;
  }

  // Live Email & Mobile Feedback
  function updateLiveEmailState() {
    const val = emailInput.value.trim();
    const hintEl = document.getElementById('hint-emailAddress');
    if (val && isValidEmail(val)) {
      clearFieldError('emailAddress');
      hintEl.classList.remove('hidden');
    } else {
      hintEl.classList.add('hidden');
      if (state.emailTouched) {
        if (!val) {
          setFieldError('emailAddress', 'Email Address is required.');
        } else {
          setFieldError(
            'emailAddress',
            'Please enter a valid email address (e.g., name@domain.com).',
          );
        }
      }
    }
  }

  function updateLiveMobileState() {
    const val = mobileInput.value.trim();
    if (state.phoneTouched) {
      if (!val) {
        setFieldError('mobileNumber', 'Mobile Number is required.');
      } else if (!isValidPhoneNumber(val)) {
        setFieldError('mobileNumber', 'Mobile Number must be exactly 10 digits.');
      } else {
        clearFieldError('mobileNumber');
      }
    }
  }

  // Submit Handler
  async function handleFormSubmit(e) {
    e.preventDefault();
    if (state.isSubmitting) return;

    clearAllErrors();
    const errors = validateForm();
    const errorKeys = Object.keys(errors);

    if (errorKeys.length > 0) {
      errorKeys.forEach((key) => setFieldError(key, errors[key]));
      const firstEl = document.querySelector(`[data-field-id="${errorKeys[0]}"]`);
      firstEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    state.isSubmitting = true;
    submitBtn.disabled = true;
    submitIconSend.classList.add('hidden');
    submitIconSpinner.classList.remove('hidden');
    submitBtnText.textContent = 'Submitting Application...';

    const applicationId = generateApplicationId();
    const submittedAt = new Date().toISOString();

    const payload = new FormData();
    payload.append('applicationId', applicationId);
    payload.append('submittedAt', submittedAt);
    payload.append('submissionToken', state.submissionToken);
    payload.append(
      '_subject',
      `VYRONIX LABS Application — ${fullLegalNameInput.value.trim()} (${applicationId})`,
    );
    payload.append('_replyto', emailInput.value.trim());

    payload.append('fullLegalName', fullLegalNameInput.value.trim());
    payload.append('email', emailInput.value.trim());
    payload.append('mobileNumber', mobileInput.value.trim());
    payload.append('dateOfBirth', dobInput.value.trim());
    payload.append('gender', genderSelect.value.trim());

    payload.append('positionApplyingFor', positionSelect.value.trim());
    payload.append('department', departmentSelect.value.trim());
    payload.append('currentEducationalQualification', eduInput.value.trim());
    if (institutionInput.value.trim()) {
      payload.append('institutionUniversityName', institutionInput.value.trim());
    }
    payload.append('currentAcademicProfessionalStatus', statusSelect.value.trim());
    payload.append('experienceLevel', state.experienceLevel);

    payload.append('skills', state.skills.join(', '));

    if (linkedinInput.value.trim()) {
      payload.append('linkedinProfile', linkedinInput.value.trim());
    }
    payload.append('githubProfile', githubInput.value.trim());
    if (portfolioInput.value.trim()) {
      payload.append('portfolioWebsite', portfolioInput.value.trim());
    }
    if (otherLinksInput.value.trim()) {
      payload.append('otherRelevantLinks', otherLinksInput.value.trim());
    }

    payload.append('termsVersion', TERMS_VERSION);
    payload.append('agreedToTerms', String(agreedCheckbox.checked));
    payload.append('confirmedAccuracy', String(accuracyCheckbox.checked));
    payload.append('consentedToProcessing', String(consentCheckbox.checked));
    payload.append('consentTimestamp', submittedAt);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        // Non-JSON response fallback
      }

      if (!response.ok) {
        const detailedError =
          (data.errors && data.errors.map((err) => err.message).filter(Boolean).join(' ')) ||
          data.error ||
          `Submission failed with status ${response.status}. Please try again.`;
        throw new Error(detailedError);
      }

      showSuccessScreen({
        applicationId,
        submittedAt,
        applicantName: fullLegalNameInput.value.trim(),
        positionApplyingFor: positionSelect.value.trim(),
      });
    } catch (err) {
      submitErrorMessage.textContent =
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while submitting your application. Please try again.';
      submitErrorBanner.classList.remove('hidden');
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitIconSend.classList.remove('hidden');
      submitIconSpinner.classList.add('hidden');
      submitBtnText.textContent = 'SUBMIT APPLICATION';
    }
  }

  function showSuccessScreen(result) {
    const formattedDate = new Date(result.submittedAt).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    document.getElementById('successAppId').textContent = result.applicationId;
    document.getElementById('successConfirmedAt').textContent = `Confirmed • ${formattedDate}`;
    document.getElementById('successApplicantName').textContent = result.applicantName;
    document.getElementById('successPosition').textContent = result.positionApplyingFor;
    document.getElementById('successConsentNote').textContent =
      `Applicant confirmed that all submitted details are accurate and agreed to all VYRONIX LABS Terms & Conditions of Application at ${formattedDate}.`;

    formView.classList.add('hidden');
    successView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDone() {
    form.reset();
    state.experienceLevel = '';
    state.skills = [];
    state.emailTouched = false;
    state.phoneTouched = false;
    state.submissionToken = createSubmissionToken();

    clearAllErrors();
    renderExperiencePills();
    renderSkillsGrid();
    syncDeclarationBoxes();
    updateProgress();

    successView.classList.add('hidden');
    formView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Initialization
  function init() {
    dobInput.max = new Date().toISOString().split('T')[0];

    populateSelect(genderSelect, GENDER_OPTIONS);
    populateSelect(positionSelect, POSITION_OPTIONS);
    populateSelect(departmentSelect, DEPARTMENT_OPTIONS);
    populateSelect(statusSelect, ACADEMIC_PROFESSIONAL_STATUS_OPTIONS);

    renderExperiencePills();
    renderSkillsGrid();
    renderTerms();
    syncDeclarationBoxes();
    updateProgress();

    // Field Listeners
    [
      fullLegalNameInput,
      dobInput,
      genderSelect,
      positionSelect,
      departmentSelect,
      eduInput,
      institutionInput,
      statusSelect,
      linkedinInput,
      githubInput,
      portfolioInput,
      otherLinksInput,
    ].forEach((el) => {
      el.addEventListener('input', () => {
        clearFieldError(el.id);
        submitErrorBanner.classList.add('hidden');
        updateProgress();
      });
      el.addEventListener('change', () => {
        clearFieldError(el.id);
        submitErrorBanner.classList.add('hidden');
        updateProgress();
      });
    });

    emailInput.addEventListener('input', () => {
      submitErrorBanner.classList.add('hidden');
      updateLiveEmailState();
      updateProgress();
    });
    emailInput.addEventListener('blur', () => {
      state.emailTouched = true;
      updateLiveEmailState();
    });

    mobileInput.addEventListener('input', () => {
      mobileInput.value = mobileInput.value.replace(/\D/g, '').slice(0, 10);
      submitErrorBanner.classList.add('hidden');
      updateLiveMobileState();
      updateProgress();
    });
    mobileInput.addEventListener('blur', () => {
      state.phoneTouched = true;
      updateLiveMobileState();
    });

    [agreedCheckbox, accuracyCheckbox, consentCheckbox].forEach((cb) => {
      cb.addEventListener('change', () => {
        submitErrorBanner.classList.add('hidden');
        syncDeclarationBoxes();
      });
    });

    // Terms & Modal Listeners
    toggleTermsBtn.addEventListener('click', () => {
      setTermsExpanded(!state.isTermsExpanded);
    });
    openTermsModalBtn.addEventListener('click', openTermsModal);
    closeTermsModalX.addEventListener('click', closeTermsModal);
    closeTermsModalBtn.addEventListener('click', closeTermsModal);

    termsModal.addEventListener('click', (e) => {
      if (e.target === termsModal) closeTermsModal();
    });

    document.querySelectorAll('.open-terms-trigger').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTermsModal();
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !termsModal.classList.contains('hidden')) {
        closeTermsModal();
      }
    });

    // Auto-open Terms & Conditions when scrolled into view
    const termsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !state.hasAutoOpenedTerms) {
          state.hasAutoOpenedTerms = true;
          setTermsExpanded(true);
          termsObserver.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    termsObserver.observe(termsSection);

    // Smooth section reveal on scroll
    const revealCards = document.querySelectorAll('.section-card.reveal-pending');
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal-visible');
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    revealCards.forEach((card) => cardObserver.observe(card));

    form.addEventListener('submit', handleFormSubmit);
    doneBtn.addEventListener('click', handleDone);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
