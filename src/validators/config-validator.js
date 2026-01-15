/**
 * Configuration Validator
 * Validates and normalizes configuration options
 */

function validateConfig(config = {}) {
  const defaultConfig = {
    wcagLevel: 'AA',
    standards: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
    screenReaders: ['JAWS', 'NVDA', 'VoiceOver'],
    checkLevel: 'comprehensive',
    format: 'text',
    includeDetails: true,
    includeSummary: true,
    rules: {}
  };

  const validatedConfig = { ...defaultConfig, ...config };

  // Validate WCAG level
  const validWCAGLevels = ['A', 'AA', 'AAA'];
  if (!validWCAGLevels.includes(validatedConfig.wcagLevel)) {
    console.warn(`Invalid WCAG level: ${validatedConfig.wcagLevel}. Using default: AA`);
    validatedConfig.wcagLevel = 'AA';
  }

  // Validate check level
  const validCheckLevels = ['basic', 'standard', 'comprehensive'];
  if (!validCheckLevels.includes(validatedConfig.checkLevel)) {
    console.warn(`Invalid check level: ${validatedConfig.checkLevel}. Using default: comprehensive`);
    validatedConfig.checkLevel = 'comprehensive';
  }

  // Validate format
  const validFormats = ['text', 'json', 'html', 'markdown', 'md'];
  if (!validFormats.includes(validatedConfig.format)) {
    console.warn(`Invalid format: ${validatedConfig.format}. Using default: text`);
    validatedConfig.format = 'text';
  }

  // Validate screen readers
  if (!Array.isArray(validatedConfig.screenReaders)) {
    console.warn('Screen readers must be an array. Using default.');
    validatedConfig.screenReaders = defaultConfig.screenReaders;
  }

  return validatedConfig;
}

module.exports = {
  validateConfig
};
