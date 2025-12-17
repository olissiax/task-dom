/*
  В функцию appendToBody передаются 3 параметра:
  tag - имя тега, content - содержимое тега и count - количество вставок.
  Необходимо, чтобы функция осуществила вставку на страницу указанный тег с указанным содержимым указанное число раз.
  Считаем, что всегда передается тег, допускающий вставку текста в качестве своего содержимого (P, DIV, I и пр.).
*/
export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        // Создаем новый элемент
        const element = document.createElement(tag);

        // Устанавливаем содержимое
        element.textContent = content;

        // Вставляем в body
        document.body.appendChild(element);
    }
}

/*
  Создайте дерево вложенных тегов DIV.
  Каждый узел дерева должен содержать childrenCount узлов.
  Глубина дерева задается параметром level.
  Каждый элемент должен иметь класс вида item_n, где n - глубина вложенности элемента. (Нумерацию ведем с единицы).
  Сформированное дерево верните в качестве результата работы функции.
*/
export function generateTree(childrenCount, level) {
    function createNode(currentLevel) {
        // Базовый случай: если достигли максимальной глубины, возвращаем null
        if (currentLevel > level) {
            return null;
        }

        // Создаем элемент div
        const node = document.createElement('div');

        // Добавляем класс с текущим уровнем
        node.className = `item_${currentLevel}`;

        // Если есть следующий уровень, создаем дочерние элементы
        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                const child = createNode(currentLevel + 1);
                if (child) {
                    node.appendChild(child);
                }
            }
        }

        return node;
    }

    // Начинаем с уровня 1
    return createNode(1);
}

/*
  Используйте функцию для создания дерева тегов DIV из предыдущего задания.
  Создайте дерево с вложенностью 3 и числом элементов в каждом узле 2.
  Далее замените все узлы второго уровня (т.е. имеющие класс item_2) на теги SECTION.
  Остальную структуру дерева сохраните неизменной, включая классы и те элементы,
  которые находились внутри переписанных тегов.
  Сформированное дерево верните в качестве результата работы функции.
*/
export function replaceNodes() {
    // Создаем дерево с параметрами: 2 дочерних элемента, 3 уровня
    const tree = generateTree(2, 3);

    // Находим все элементы второго уровня
    const level2Elements = tree.querySelectorAll('.item_2');

    // Заменяем каждый DIV с классом item_2 на SECTION
    level2Elements.forEach((divElement) => {
        // Создаем новый элемент SECTION
        const sectionElement = document.createElement('section');

        // Копируем все атрибуты и классы
        sectionElement.className = divElement.className;

        // Перемещаем всех детей из DIV в SECTION
        while (divElement.firstChild) {
            sectionElement.appendChild(divElement.firstChild);
        }

        // Заменяем DIV на SECTION в родительском элементе
        if (divElement.parentNode) {
            divElement.parentNode.replaceChild(sectionElement, divElement);
        }
    });

    return tree;
}
