import orderByProps from '../orderByProps';

describe('orderByProps function', () => {
  test('sorts properties correctly', () => {
    const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
    const order = ['name', 'level'];
    const expected = [
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('handles empty order array', () => {
    const obj = { name: 'мечник', health: 10 };
    const order = [];
    const expected = [
      { key: 'health', value: 10 },
      { key: 'name', value: 'мечник' },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('handles non-existent order properties', () => {
    const obj = { name: 'мечник', health: 10 };
    const order = ['level', 'name'];
    const expected = [
      { key: 'name', value: 'мечник' },
      { key: 'health', value: 10 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });
});