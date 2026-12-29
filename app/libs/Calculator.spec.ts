import {Calculator} from './Calculator';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    document.body.innerHTML = '<input type="text" id="dashboard" class="app-result">';
    localStorage.clear();
    calculator = new Calculator();
  });

  describe('when it is created', () => {
    it('should find the dashboard input', () => {
      expect(calculator.dashboard).toBe(document.getElementById('dashboard'));
    });

    it('should set the first theme by default', () => {
      expect(localStorage.getItem('theme')).toBe('theme-one');
      expect(document.body.className).toBe('theme-one');
    });
  });

  describe('printDigit', () => {
    it('should add digits to the dashboard', () => {
      calculator.printDigit('5');
      calculator.printDigit('5');
      expect(calculator.dashboard.value).toBe('55');
    });
  });

  describe('printAction', () => {
    it('should add an operator after a digit', () => {
      calculator.printDigit('2');
      calculator.printAction('+');
      expect(calculator.dashboard.value).toBe('2+');
    });

    it('should not add an operator to an empty dashboard', () => {
      calculator.printAction('*');
      expect(calculator.dashboard.value).toBe('');
    });

    it('should not add two operators in a row', () => {
      calculator.dashboard.value = '7-';
      calculator.printAction('/');
      expect(calculator.dashboard.value).toBe('7-');
    });

    it('should make the number negative on +/-', () => {
      calculator.dashboard.value = '12';
      calculator.printAction('+/-');
      expect(calculator.dashboard.value).toBe('-12');
    });

    it('should remove the minus on +/- if the number is already negative', () => {
      calculator.dashboard.value = '-12';
      calculator.printAction('+/-');
      expect(calculator.dashboard.value).toBe('12');
    });
  });

  describe('solve', () => {
    it('should calculate the expression', () => {
      calculator.dashboard.value = '2+3*4';
      calculator.solve();
      expect(calculator.dashboard.value).toBe('14');
    });

    it('should handle division', () => {
      calculator.dashboard.value = '10/4';
      calculator.solve();
      expect(calculator.dashboard.value).toBe('2.5');
    });
  });

  describe('clr', () => {
    it('should clear the dashboard', () => {
      calculator.dashboard.value = '123';
      calculator.clr();
      expect(calculator.dashboard.value).toBe('');
    });
  });

  describe('setTheme', () => {
    it('should save the theme and apply it to body', () => {
      calculator.setTheme('theme-second');
      expect(localStorage.getItem('theme')).toBe('theme-second');
      expect(document.body.className).toBe('theme-second');
    });
  });

  describe('toggleTheme', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should switch from the first theme to the second after a delay', () => {
      const setThemeSpy = jest.spyOn(calculator, 'setTheme');

      calculator.toggleTheme();
      expect(setThemeSpy).not.toHaveBeenCalled();

      jest.advanceTimersByTime(500);
      expect(setThemeSpy).toHaveBeenCalledWith('theme-second');
      expect(document.body.className).toBe('theme-second');
    });

    it('should switch back to the first theme', () => {
      calculator.setTheme('theme-second');
      calculator.toggleTheme();
      jest.runAllTimers();
      expect(document.body.className).toBe('theme-one');
    });
  });

  describe('save and paste', () => {
    it('should save the current value to localStorage', () => {
      calculator.dashboard.value = '42';
      calculator.save();
      expect(localStorage.getItem('result')).toBe('42');
    });

    it('should paste the saved value using printDigit', () => {
      localStorage.setItem('result', '42');
      const printDigitSpy = jest.spyOn(calculator, 'printDigit');

      calculator.paste();

      expect(printDigitSpy).toHaveBeenCalledWith('42');
      expect(calculator.dashboard.value).toBe('42');
    });
  });
});
