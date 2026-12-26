// PivotVLSI Embedded Systems Home Page (गृहपृष्ठ_अनुप्रयोगः)

document.addEventListener('DOMContentLoaded', () => {
  /* Mobile hamburger navigation */
  const मार्ग_कुञ्जिका = document.getElementById('मार्ग-कुञ्जिका');
  const मार्ग_सूचिः = document.getElementById('मार्गसञ्चारकडी');
  if (मार्ग_कुञ्जिका && मार्ग_सूचिः) {
    const मार्ग_स्थापनम् = (उद्घाटितम्) => {
      मार्ग_सूचिः.classList.toggle('मार्ग-उद्घाटितम्', उद्घाटितम्);
      मार्ग_कुञ्जिका.classList.toggle('मार्ग-उद्घाटितम्', उद्घाटितम्);
      मार्ग_कुञ्जिका.setAttribute('aria-expanded', String(उद्घाटितम्));
    };
    मार्ग_कुञ्जिका.addEventListener('click', () => {
      मार्ग_स्थापनम्(!मार्ग_सूचिः.classList.contains('मार्ग-उद्घाटितम्'));
    });
    मार्ग_सूचिः.querySelectorAll('a').forEach((कडी) => {
      कडी.addEventListener('click', () => मार्ग_स्थापनम्(false));
    });
    document.addEventListener('keydown', (घटना) => {
      if (घटना.key === 'Escape') मार्ग_स्थापनम्(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) मार्ग_स्थापनम्(false);
    });
  }
});
