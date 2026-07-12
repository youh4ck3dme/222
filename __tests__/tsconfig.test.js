const fs = require('fs');
const path = require('path');

describe('tsconfig.json', () => {
  const tsconfig = JSON.parse(fs.readFileSync(path.join(__dirname, '../tsconfig.json'), 'utf-8'));

  it('maps the @/styles alias to the styles directory', () => {
    expect(tsconfig.compilerOptions.paths['@/styles/*']).toEqual(['styles/*']);
  });

  it('still contains all previously configured path aliases', () => {
    expect(tsconfig.compilerOptions.paths).toEqual({
      '@/components/*': ['components/*'],
      '@/lib/*': ['lib/*'],
      '@/data/*': ['data/*'],
      '@/locales/*': ['locales/*'],
      '@/styles/*': ['styles/*']
    });
  });
});