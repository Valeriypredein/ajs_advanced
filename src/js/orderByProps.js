function compareAlphabetically(a, b, locale = 'ru') {
  return String(a).localeCompare(String(b), locale, {
    sensitivity: 'base',
    ignorePunctuation: true,
    numeric: true
  });
}


function orderByProps(obj, order) {
  const result = [];
  const addedProps = new Set();


  for (const prop of order) {
    if (obj.hasOwnProperty(prop)) {
      result.push({ key: prop, value: obj[prop] });
      addedProps.add(prop);
    }
  }

  // Собираем оставшиеся свойства и сортируем их
  const remainingProps = [];
  for (const prop in obj) {
    if (!addedProps.has(prop)) {
      remainingProps.push(prop);
    }
  }
  
  remainingProps.sort((a, b) => compareAlphabetically(a, b));

  for (const prop of remainingProps) {
    result.push({ key: prop, value: obj[prop] });
  }

  return result;
}

export default orderByProps;