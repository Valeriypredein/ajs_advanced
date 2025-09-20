function orderByProps(obj, order) {
  const result = [];
  const addedProps = new Set();

  // Добавляем свойства согласно порядку (с использованием Object.hasOwn)
  order.forEach((prop) => {
    if (Object.hasOwn(obj, prop)) {
      result.push({ key: prop, value: obj[prop] });
      addedProps.add(prop);
    }
  });

  // Собираем оставшиеся свойства и сортируем их
  const remainingProps = [];
  Object.keys(obj).forEach((prop) => {
    if (!addedProps.has(prop)) {
      remainingProps.push(prop);
    }
  });
  
  // Используем localeCompare для сортировки
  remainingProps.sort((a, b) => a.localeCompare(b, 'ru', {
    sensitivity: 'base',
    ignorePunctuation: true,
    numeric: true,
  }));

  // Добавляем отсортированные свойства
  remainingProps.forEach((prop) => {
    result.push({ key: prop, value: obj[prop] });
  });

  return result;
}

export default orderByProps;