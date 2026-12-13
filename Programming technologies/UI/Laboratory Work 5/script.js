/**
 * ============================================================================
 * АИС «Система начисления зарплаты» (PayrollHub)
 * Лабораторная работа № 6.a & 6.b:
 * 1. Основы JavaScript, ES6 классы, коллекции данных, валидация, пагинация, фильтрация.
 * 2. Работа с DOM API, разделение View, реакция на текущего пользователя (user).
 * 3. Глобальные функции для консольной демонстрации бизнес-логики.
 *
 * Студент: Степаненко Максим Юрьевич, 3 курс, 6 группа ФПМИ БГУ
 * Преподаватель: Зенько Татьяна Алексеевна
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. ИСХОДНЫЙ МАССИВ ДАННЫХ ObjInf (МИНИМУМ 20 ОБЪЕКТОВ)
  // --------------------------------------------------------------------------
  const ObjInf = [
    {
      id: '1',
      description: 'Учет рабочего времени: разработка архитектуры модуля расчета зарплаты',
      createdAt: new Date('2026-11-01T09:00:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-01T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub Core'
    },
    {
      id: '2',
      description: 'Внесение данных табеля: верстка пользовательского интерфейса карточки времени',
      createdAt: new Date('2026-11-02T09:30:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-02T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub UI'
    },
    {
      id: '3',
      description: 'Сверхурочная работа: отладка интеграции с базой данных в режиме Read-Only',
      createdAt: new Date('2026-11-03T10:00:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-03T00:00:00'),
      hoursWorked: 10.0,
      overtimeHours: 2.0,
      hourlyRate: 25.50,
      grossPay: 280.50, // 8 * 25.50 + 2 * (25.50 * 1.5) = 204 + 76.5 = 280.50
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'Legacy DB Adapter'
    },
    {
      id: '4',
      description: 'Тестирование алгоритма начисления налоговых вычетов (подоходный налог 13%)',
      createdAt: new Date('2026-11-04T08:45:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-04T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'Payroll Calculation'
    },
    {
      id: '5',
      description: 'Сверхурочная смена: закрытие спринта и подготовка к пятничному расчету выплат',
      createdAt: new Date('2026-11-05T09:15:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-05T00:00:00'),
      hoursWorked: 10.0,
      overtimeHours: 2.0,
      hourlyRate: 25.50,
      grossPay: 280.50,
      status: 'Submitted',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub Core'
    },
    {
      id: '6',
      description: 'Составление регламентного отчета по фонду оплаты труда за октябрь',
      createdAt: new Date('2026-11-06T10:00:00'),
      author: 'Алена Васильева',
      photoLink: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      workDate: new Date('2026-11-06T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 280.00,
      status: 'Approved',
      department: 'Бухгалтерия',
      employeeId: '102',
      project: 'ФОТ Отчетность'
    },
    {
      id: '7',
      description: 'Сверка платежных ведомостей и проверка способов перечисления средств служащим',
      createdAt: new Date('2026-11-07T09:00:00'),
      author: 'Алена Васильева',
      photoLink: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      workDate: new Date('2026-11-07T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 280.00,
      status: 'Approved',
      department: 'Бухгалтерия',
      employeeId: '102',
      project: 'Банковский клиринг'
    },
    {
      id: '8',
      description: 'Контроль 40-часовой рабочей недели для сотрудников с фиксированным окладом',
      createdAt: new Date('2026-11-08T09:30:00'),
      author: 'Алена Васильева',
      photoLink: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      workDate: new Date('2026-11-08T00:00:00'),
      hoursWorked: 7.5,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 262.50,
      status: 'Paid',
      department: 'Бухгалтерия',
      employeeId: '102',
      project: 'Аудит окладов'
    },
    {
      id: '9',
      description: 'Проведение переговоров и заключение контракта на поставку партии оборудования',
      createdAt: new Date('2026-11-08T11:00:00'),
      author: 'Дмитрий Ковалев',
      photoLink: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      workDate: new Date('2026-11-08T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 23.75,
      grossPay: 190.00,
      status: 'Approved',
      department: 'Отдел продаж',
      employeeId: '103',
      project: 'Заказ ORD-2026-881'
    },
    {
      id: '10',
      description: 'Регистрация закрытого заказа на поставку для начисления 15% комиссии',
      createdAt: new Date('2026-11-09T14:20:00'),
      author: 'Дмитрий Ковалев',
      photoLink: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      workDate: new Date('2026-11-09T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 23.75,
      grossPay: 190.00,
      status: 'Approved',
      department: 'Отдел продаж',
      employeeId: '103',
      project: 'Заказ ORD-2026-892'
    },
    {
      id: '11',
      description: 'Тестирование клиентского приложения на персональных компьютерах филиала Варшава',
      createdAt: new Date('2026-11-09T09:00:00'),
      author: 'Сергей Смирнов',
      photoLink: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      workDate: new Date('2026-11-09T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 280.00,
      status: 'Approved',
      department: 'Филиал Варшава',
      employeeId: '104',
      project: 'QA Deploy'
    },
    {
      id: '12',
      description: 'Сверхурочные работы по развертыванию серверной части в дата-центре филиала',
      createdAt: new Date('2026-11-10T08:30:00'),
      author: 'Сергей Смирнов',
      photoLink: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      workDate: new Date('2026-11-10T00:00:00'),
      hoursWorked: 11.0,
      overtimeHours: 3.0,
      hourlyRate: 35.00,
      grossPay: 437.50, // 8 * 35 + 3 * (35 * 1.5) = 280 + 157.5 = 437.50
      status: 'Submitted',
      department: 'Филиал Варшава',
      employeeId: '104',
      project: 'Инфраструктура'
    },
    {
      id: '13',
      description: 'Ввод карточки учета рабочего времени: рефакторинг обработчиков событий',
      createdAt: new Date('2026-11-11T09:00:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-11T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub Core'
    },
    {
      id: '14',
      description: 'Оптимизация производительности фонового процесса расчета заработной платы',
      createdAt: new Date('2026-11-12T09:15:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-12T00:00:00'),
      hoursWorked: 9.0,
      overtimeHours: 1.0,
      hourlyRate: 25.50,
      grossPay: 242.25, // 8 * 25.50 + 1 * 38.25 = 242.25
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub Core'
    },
    {
      id: '15',
      description: 'Плановая проверка карточек табеля сотрудников бухгалтерии за первую декаду',
      createdAt: new Date('2026-11-12T10:30:00'),
      author: 'Алена Васильева',
      photoLink: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      workDate: new Date('2026-11-12T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 280.00,
      status: 'Approved',
      department: 'Бухгалтерия',
      employeeId: '102',
      project: 'Аудит табелей'
    },
    {
      id: '16',
      description: 'Презентация нового прайс-листа и оформление заказов на комиссионной основе',
      createdAt: new Date('2026-11-13T11:45:00'),
      author: 'Дмитрий Ковалев',
      photoLink: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      workDate: new Date('2026-11-13T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 23.75,
      grossPay: 190.00,
      status: 'Approved',
      department: 'Отдел продаж',
      employeeId: '103',
      project: 'Корпоративные продажи'
    },
    {
      id: '17',
      description: 'Регламентное пятничное закрытие расчетного периода для почасовых служащих',
      createdAt: new Date('2026-11-13T17:00:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-13T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Paid',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'Пятничный расчет'
    },
    {
      id: '18',
      description: 'Настройка защищенного протокола аудита безопасности входа служащих в АИС',
      createdAt: new Date('2026-11-14T09:00:00'),
      author: 'Сергей Смирнов',
      photoLink: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      workDate: new Date('2026-11-14T00:00:00'),
      hoursWorked: 6.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 210.00,
      status: 'Approved',
      department: 'Филиал Варшава',
      employeeId: '104',
      project: 'Security Audit'
    },
    {
      id: '19',
      description: 'Внесение заявления на ежегодный 28-дневный отпуск (проверка правила 60 дней)',
      createdAt: new Date('2026-11-15T12:00:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-15T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'Модуль отпусков'
    },
    {
      id: '20',
      description: 'Разработка генератора печатных форм расчетных чеков Paycheck в формате PDF',
      createdAt: new Date('2026-11-16T09:30:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-16T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Approved',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PDF Generator'
    },
    {
      id: '21',
      description: 'Формирование сводки отработанного времени за вторую неделю ноября',
      createdAt: new Date('2026-11-16T14:00:00'),
      author: 'Алена Васильева',
      photoLink: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      workDate: new Date('2026-11-16T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 280.00,
      status: 'Approved',
      department: 'Бухгалтерия',
      employeeId: '102',
      project: 'ФОТ Отчетность'
    },
    {
      id: '22',
      description: 'Согласование спецификаций поставки с региональными дилерами',
      createdAt: new Date('2026-11-17T10:15:00'),
      author: 'Дмитрий Ковалев',
      photoLink: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      workDate: new Date('2026-11-17T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 23.75,
      grossPay: 190.00,
      status: 'Submitted',
      department: 'Отдел продаж',
      employeeId: '103',
      project: 'Продажи B2B'
    },
    {
      id: '23',
      description: 'Проверка локализации интерфейса и валютных пересчетов (BYN / PLN)',
      createdAt: new Date('2026-11-17T11:00:00'),
      author: 'Сергей Смирнов',
      photoLink: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      workDate: new Date('2026-11-17T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 35.00,
      grossPay: 280.00,
      status: 'Approved',
      department: 'Филиал Варшава',
      employeeId: '104',
      project: 'Multi-Currency'
    },
    {
      id: '24',
      description: 'Подготовка тестовых данных для автоматической проверки бизнес-правил MVC',
      createdAt: new Date('2026-11-18T09:00:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-18T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Draft',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub Core'
    },
    {
      id: '25',
      description: 'Интеграционное тестирование диаграммы объектов с реальными экземплярами',
      createdAt: new Date('2026-11-18T14:30:00'),
      author: 'Иван Аношко',
      photoLink: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      workDate: new Date('2026-11-18T00:00:00'),
      hoursWorked: 8.0,
      overtimeHours: 0.0,
      hourlyRate: 25.50,
      grossPay: 204.00,
      status: 'Draft',
      department: 'IT Департамент',
      employeeId: '101',
      project: 'PayrollHub Core'
    }
  ];

  // --------------------------------------------------------------------------
  // 2. ES6 КЛАСС КОЛЛЕКЦИИ (MODEL LAYER MVC)
  // --------------------------------------------------------------------------
  class PayrollCollection {
    /**
     * Приватное поле для хранения списка информации.
     * Оформлено в соответствии с private methods/fields notation (_objs).
     */
    _objs = [];

    /**
     * Конструктор: создает коллекцию на основе массива информации.
     * @param {Array<Object>} [initialObjs=[]]
     */
    constructor(initialObjs = []) {
      if (Array.isArray(initialObjs)) {
        this.addAll(initialObjs);
      }
    }

    /**
     * Проверка объекта Obj на валидность:
     * - id: string, не пустой
     * - description: string, длина < 200 символов, не пустой
     * - createdAt: Date, валидная дата
     * - author: string, не должно быть пустым
     * - photoLink: string, опциональное поле
     * - hoursWorked: number, диапазон [0.5 ... 24]
     * @param {Object} obj
     * @returns {boolean}
     */
    static validateObj(obj) {
      if (!obj || typeof obj !== 'object') {
        return false;
      }

      // id: обязательное, тип string, не пустое
      if (typeof obj.id !== 'string' || obj.id.trim().length === 0) {
        return false;
      }

      // description: обязательное, string, длина < 200, не пустое
      if (typeof obj.description !== 'string' || obj.description.trim().length === 0 || obj.description.length >= 200) {
        return false;
      }

      // createdAt: обязательное, Date, валидный объект даты
      if (!(obj.createdAt instanceof Date) || isNaN(obj.createdAt.getTime())) {
        return false;
      }

      // author: обязательное, string, не пустое
      if (typeof obj.author !== 'string' || obj.author.trim().length === 0) {
        return false;
      }

      // photoLink: опциональное, если есть — должно быть строкой
      if (obj.photoLink !== undefined && obj.photoLink !== null && typeof obj.photoLink !== 'string') {
        return false;
      }

      // hoursWorked (доп. поле по заданию): number в диапазоне 0.5 - 24
      if (obj.hoursWorked !== undefined) {
        if (typeof obj.hoursWorked !== 'number' || isNaN(obj.hoursWorked) || obj.hoursWorked < 0.5 || obj.hoursWorked > 24) {
          return false;
        }
      }

      return true;
    }

    /**
     * Метод валидации экземпляра (делегирует к статическому).
     * @param {Object} obj
     * @returns {boolean}
     */
    validateObj(obj) {
      return PayrollCollection.validateObj(obj);
    }

    /**
     * Получить массив объектов с сортировкой и пагинацией.
     * @param {number} [skip=0] С какого элемента считывать информацию
     * @param {number} [top=10] Сколько информации получить
     * @param {Object} [filterConfig={}] Параметры фильтрации и сортировки
     * @returns {Array<Object>}
     */
    getObjs(skip = 0, top = 10, filterConfig = {}) {
      if (typeof skip !== 'number' || skip < 0) skip = 0;
      if (typeof top !== 'number' || top <= 0) top = 10;
      if (!filterConfig || typeof filterConfig !== 'object') filterConfig = {};

      let result = this._objs.slice();

      // Применение фильтрации по полям структуры ObjInf
      if (filterConfig.author && typeof filterConfig.author === 'string') {
        const authorFilter = filterConfig.author.trim().toLowerCase();
        result = result.filter(item => item.author && item.author.toLowerCase().includes(authorFilter));
      }

      if (filterConfig.description && typeof filterConfig.description === 'string') {
        const descFilter = filterConfig.description.trim().toLowerCase();
        result = result.filter(item => item.description && item.description.toLowerCase().includes(descFilter));
      }

      if (filterConfig.status && typeof filterConfig.status === 'string' && filterConfig.status !== 'all') {
        const statusFilter = filterConfig.status.toLowerCase();
        result = result.filter(item => item.status && item.status.toLowerCase() === statusFilter);
      }

      if (filterConfig.department && typeof filterConfig.department === 'string' && filterConfig.department !== 'all') {
        const deptFilter = filterConfig.department.toLowerCase();
        result = result.filter(item => item.department && item.department.toLowerCase() === deptFilter);
      }

      if (filterConfig.employeeId && typeof filterConfig.employeeId === 'string') {
        result = result.filter(item => item.employeeId === filterConfig.employeeId);
      }

      // Фильтрация по датам
      if (filterConfig.dateFrom instanceof Date && !isNaN(filterConfig.dateFrom.getTime())) {
        result = result.filter(item => item.createdAt >= filterConfig.dateFrom || (item.workDate && item.workDate >= filterConfig.dateFrom));
      }

      if (filterConfig.dateTo instanceof Date && !isNaN(filterConfig.dateTo.getTime())) {
        result = result.filter(item => item.createdAt <= filterConfig.dateTo || (item.workDate && item.workDate <= filterConfig.dateTo));
      }

      // Сортировка:
      // По умолчанию: по дате создания (createdAt) убывание, либо по Id
      const sortBy = filterConfig.sortBy || 'createdAt';
      const sortOrder = (filterConfig.sortOrder && filterConfig.sortOrder.toLowerCase() === 'asc') ? 1 : -1;

      result.sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];

        if (valA instanceof Date) valA = valA.getTime();
        if (valB instanceof Date) valB = valB.getTime();

        if (typeof valA === 'string') {
          return valA.localeCompare(valB) * sortOrder;
        }

        if (valA < valB) return -1 * sortOrder;
        if (valA > valB) return 1 * sortOrder;
        return 0;
      });

      // Пагинация (skip / top)
      return result.slice(skip, skip + top);
    }

    /**
     * Получить информацию из массива Objs с определенным id.
     * @param {string} id
     * @returns {Object|undefined}
     */
    getObj(id) {
      if (typeof id !== 'string' || id.trim().length === 0) {
        return undefined;
      }
      const found = this._objs.find(item => item.id === id);
      return found ? this._clone(found) : undefined;
    }

    /**
     * Добавить новый Obj в коллекцию, предварительно проверив на валидность и уникальность id.
     * @param {Object} obj
     * @returns {boolean}
     */
    addObj(obj) {
      if (!this.validateObj(obj)) {
        return false;
      }

      // Проверка уникальности id
      if (this._objs.some(item => item.id === obj.id)) {
        return false;
      }

      // Авто-вычисление сверхурочных и суммы при необходимости
      const newObj = this._enrichPayData(this._clone(obj));
      this._objs.push(newObj);
      return true;
    }

    /**
     * Изменить информацию в массиве Objs по id.
     * Нельзя менять поля: id, author, createdAt!
     * @param {string} id
     * @param {Object} fieldsToUpdate
     * @returns {boolean}
     */
    editObj(id, fieldsToUpdate) {
      if (typeof id !== 'string' || !fieldsToUpdate || typeof fieldsToUpdate !== 'object') {
        return false;
      }

      const index = this._findIdx(id);
      if (index === -1) {
        return false;
      }

      const current = this._objs[index];

      // Создаем кандидата на обновление, запрещая перезапись id, author, createdAt
      const candidate = {
        ...current,
        ...fieldsToUpdate,
        id: current.id,
        author: current.author,
        createdAt: current.createdAt
      };

      // Проверяем валидность результирующего объекта
      if (!this.validateObj(candidate)) {
        return false;
      }

      // Обновляем в коллекции
      this._objs[index] = this._enrichPayData(candidate);
      return true;
    }

    /**
     * Удалить объект по id из массива Objs.
     * @param {string} id
     * @returns {boolean}
     */
    removeObj(id) {
      if (typeof id !== 'string') {
        return false;
      }
      const index = this._findIdx(id);
      if (index === -1) {
        return false;
      }
      this._objs.splice(index, 1);
      return true;
    }

    /**
     * Добавить всю информацию из массива в коллекцию.
     * @param {Array<Object>} objs
     * @returns {Array<Object>} Массив объектов, которые НЕ удалось добавить
     */
    addAll(objs) {
      if (!Array.isArray(objs)) {
        return [];
      }
      const unadded = [];
      for (const item of objs) {
        if (!this.addObj(item)) {
          unadded.push(item);
        }
      }
      return unadded;
    }

    /**
     * Очистить коллекцию.
     */
    clear() {
      this._objs = [];
    }

    /**
     * Получить общее количество элементов в коллекции.
     * @returns {number}
     */
    get size() {
      return this._objs.length;
    }

    /**
     * Вспомогательный метод поиска индекса по id.
     * @private
     */
    _findIdx(id) {
      return this._objs.findIndex(item => item.id === id);
    }

    /**
     * Вспомогательный метод глубокого клонирования.
     * @private
     */
    _clone(obj) {
      const copy = { ...obj };
      if (obj.createdAt instanceof Date) {
        copy.createdAt = new Date(obj.createdAt.getTime());
      }
      if (obj.workDate instanceof Date) {
        copy.workDate = new Date(obj.workDate.getTime());
      }
      return copy;
    }

    /**
     * Вспомогательный метод расчета сверхурочных и оплаты по правилам задания.
     * @private
     */
    _enrichPayData(item) {
      const hours = Number(item.hoursWorked) || 8.0;
      const rate = Number(item.hourlyRate) || 25.50;
      const overtime = hours > 8 ? hours - 8 : 0;
      const standard = hours > 8 ? 8 : hours;
      const gross = standard * rate + overtime * (rate * 1.5);

      item.overtimeHours = Number(overtime.toFixed(1));
      item.grossPay = Number(gross.toFixed(2));
      return item;
    }
  }

  // --------------------------------------------------------------------------
  // 3. СЛОЙ ОТОБРАЖЕНИЯ (VIEW LAYER - РАБОТА С DOM API)
  // --------------------------------------------------------------------------

  /**
   * Класс View для управления отображением шапки и профиля пользователя
   */

  /**
   * Проверка прав администратора
   * @param {string|null} user
   * @returns {boolean}
   */
  function isAdmin(user) {
    if (!user || typeof user !== 'string') return false;
    const lower = user.trim().toLowerCase();
    return lower.includes('администратор') || lower.includes('admin');
  }

  class HeaderView {
    constructor() {
      this.userNameEl = typeof document !== 'undefined' ? document.querySelector('.user-display-name') : null;
      this.userRoleEl = typeof document !== 'undefined' ? document.querySelector('.user-display-role') : null;
      this.userAvatarEl = typeof document !== 'undefined' ? document.querySelector('.user-avatar-circle') : null;
      this.userLinkEl = typeof document !== 'undefined' ? document.querySelector('.user-card-link') : null;
      this.adminTabLink = typeof document !== 'undefined' ? document.querySelector('.nav-tab-admin') : null;
    }

    /**
     * Отобразить элементы, зависящие от наличия текущего пользователя (user).
     * @param {string|null} user
     */
    render(user) {
      const adminMode = isAdmin(user);

      if (this.userNameEl) {
        if (user) {
          this.userNameEl.textContent = user;
          const initials = user.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
          if (this.userAvatarEl) this.userAvatarEl.textContent = initials || 'US';

          if (adminMode) {
            if (this.userRoleEl) this.userRoleEl.textContent = 'Администратор • HR Admin';
          } else {
            if (this.userRoleEl) this.userRoleEl.textContent = 'Служащий • ID 101';
          }
        } else {
          this.userNameEl.textContent = 'Гость';
          if (this.userRoleEl) this.userRoleEl.textContent = 'Не авторизован';
          if (this.userAvatarEl) this.userAvatarEl.textContent = '👤';
        }
      }

      // Ролевой контроль вкладки «Панель администратора» в навигации:
      // Доступна только администратору! Для обычных служащих перенаправляет на ошибку 403.
      if (this.adminTabLink) {
        if (adminMode) {
          this.adminTabLink.href = '#view-admin';
          this.adminTabLink.classList.remove('tab-locked');
          this.adminTabLink.title = 'Панель администратора (Доступ разрешен)';
          this.adminTabLink.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            <span>Панель администратора</span>
            <span class="role-pill-admin">HR Admin</span>
          `;
        } else {
          this.adminTabLink.href = '#view-error';
          this.adminTabLink.classList.add('tab-locked');
          this.adminTabLink.title = 'Доступ запрещен: панель доступна исключительно администратору';
          this.adminTabLink.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span>Панель администратора</span>
            <span class="role-pill-locked">🔒 Доступ закрыт</span>
          `;
        }
      }

      // Переключаем видимость кнопок добавления в зависимости от наличия пользователя
      if (typeof document !== 'undefined') {
        const addButtons = document.querySelectorAll('.page-header-actions .btn-primary, #dashboard-btn-add-hours');
        addButtons.forEach(btn => {
          if (!user) {
            btn.style.opacity = '0.4';
            btn.title = 'Требуется авторизация для добавления записей';
          } else {
            btn.style.opacity = '1';
            btn.title = '';
          }
        });
      }
    }
  }

  /**
   * Класс View для отображения списка табелей (Timecards) через DOM API (без <table>)
   */
  class TimecardListView {
    constructor(fullContainerSelector, summaryContainerSelector) {
      this.fullContainer = typeof document !== 'undefined' ? document.querySelector(fullContainerSelector) : null;
      this.summaryContainer = typeof document !== 'undefined' ? document.querySelector(summaryContainerSelector) : null;
    }

    /**
     * Отрендерить список табелей в DOM-дереве
     * @param {Array<Object>} items
     * @param {string|null} currentUser
     */
    render(items, currentUser = null) {
      if (this.fullContainer) {
        this._renderList(this.fullContainer, items, currentUser, true);
      }
      if (this.summaryContainer) {
        // На дашборде отображаем первые 3 недавние записи
        this._renderList(this.summaryContainer, items.slice(0, 3), currentUser, false);
      }
    }

    /**
     * Добавить один объект в DOM (в начало списка)
     * @param {Object} item
     * @param {string|null} currentUser
     */
    prependItem(item, currentUser = null) {
      if (this.fullContainer) {
        const row = this._buildRow(item, currentUser, true);
        const firstRow = this.fullContainer.querySelector('.grid-body-row');
        if (firstRow) {
          this.fullContainer.insertBefore(row, firstRow);
        } else {
          this.fullContainer.appendChild(row);
        }
      }
    }

    /**
     * Обновить существующий элемент в DOM
     * @param {Object} item
     * @param {string|null} currentUser
     */
    updateItem(item, currentUser = null) {
      if (this.fullContainer) {
        const oldRow = this.fullContainer.querySelector(`[data-id="${item.id}"]`);
        if (oldRow) {
          const newRow = this._buildRow(item, currentUser, true);
          this.fullContainer.replaceChild(newRow, oldRow);
        }
      }
    }

    /**
     * Удалить элемент из DOM
     * @param {string} id
     */
    removeItem(id) {
      if (this.fullContainer) {
        const row = this.fullContainer.querySelector(`[data-id="${id}"]`);
        if (row) {
          row.style.transition = 'all 0.3s ease';
          row.style.opacity = '0';
          row.style.transform = 'translateX(20px)';
          setTimeout(() => row.remove(), 300);
        }
      }
      if (this.summaryContainer) {
        const rowSummary = this.summaryContainer.querySelector(`[data-id="${id}"]`);
        if (rowSummary) rowSummary.remove();
      }
    }

    _renderList(container, items, currentUser, isFullTable) {
      // Очищаем предыдущие строки (сохраняя шапку grid-head-row)
      const existingRows = container.querySelectorAll('.grid-body-row');
      existingRows.forEach(r => r.remove());

      if (!items || items.length === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'grid-body-row empty-grid-row';
        emptyDiv.setAttribute('role', 'row');
        emptyDiv.innerHTML = '<div class="grid-td" style="grid-column: 1 / -1; text-align: center; padding: 24px; color: #94a3b8;">Записей не найдено</div>';
        container.appendChild(emptyDiv);
        return;
      }

      for (const item of items) {
        const row = this._buildRow(item, currentUser, isFullTable);
        container.appendChild(row);
      }
    }

    /**
     * Создание DOM-элемента строки табеля с помощью DOM API (без <table>)
     */
    _buildRow(item, currentUser, isFullTable) {
      const row = document.createElement('div');
      row.className = 'grid-body-row';
      row.setAttribute('role', 'row');
      row.setAttribute('data-id', item.id);

      if (item.overtimeHours > 0) {
        row.classList.add('row-accent-overtime');
      }

      // Форматирование даты
      const d = item.workDate instanceof Date ? item.workDate : new Date(item.workDate || item.createdAt);
      const dateStr = d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const dayOfWeek = d.toLocaleDateString('ru-RU', { weekday: 'long' });
      const capDay = dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1);

      // Статус пилюля
      let statusClass = 'blue';
      if (item.status === 'Approved') statusClass = 'green';
      if (item.status === 'Submitted') statusClass = 'blue';
      if (item.status === 'Paid') statusClass = 'purple';
      if (item.status === 'Draft') statusClass = 'amber';

      // Определение прав на редактирование и удаление (подпункт 1.5):
      // Если currentUser не задан (гость) — кнопки скрыты.
      // Если задан — кнопки доступны для своих записей или администратора.
      const isOwner = currentUser && (currentUser === item.author || currentUser.toLowerCase().includes('администратор') || currentUser.toLowerCase().includes('admin'));

      if (isFullTable) {
        // Полная таблица на вкладке #view-timecards (7 колонок)
        const cellId = document.createElement('div');
        cellId.className = 'grid-td';
        cellId.setAttribute('role', 'cell');
        cellId.innerHTML = `<strong>#TC-${item.employeeId || '101'}-${item.id.padStart(2, '0')}</strong>`;
        row.appendChild(cellId);

        const cellDate = document.createElement('div');
        cellDate.className = 'grid-td';
        cellDate.setAttribute('role', 'cell');
        cellDate.textContent = dateStr;
        row.appendChild(cellDate);

        const cellHours = document.createElement('div');
        cellHours.className = 'grid-td';
        cellHours.setAttribute('role', 'cell');
        cellHours.textContent = `${Number(item.hoursWorked).toFixed(1)} ч`;
        row.appendChild(cellHours);

        const cellOvertime = document.createElement('div');
        cellOvertime.className = 'grid-td';
        cellOvertime.setAttribute('role', 'cell');
        if (item.overtimeHours > 0) {
          cellOvertime.innerHTML = `<span class="status-pill amber">${item.overtimeHours.toFixed(1)} ч x 1.5</span>`;
        } else {
          cellOvertime.innerHTML = '<span class="text-subtle">—</span>';
        }
        row.appendChild(cellOvertime);

        const cellPay = document.createElement('div');
        cellPay.className = 'grid-td';
        cellPay.setAttribute('role', 'cell');
        cellPay.textContent = `${Number(item.grossPay).toFixed(2)} BYN`;
        row.appendChild(cellPay);

        const cellStatus = document.createElement('div');
        cellStatus.className = 'grid-td';
        cellStatus.setAttribute('role', 'cell');
        cellStatus.innerHTML = `<span class="status-pill ${statusClass}">${item.status || 'Draft'}</span>`;
        row.appendChild(cellStatus);

        const cellActions = document.createElement('div');
        cellActions.className = 'grid-td grid-td-right';
        cellActions.setAttribute('role', 'cell');

        if (isOwner) {
          cellActions.innerHTML = `
            <div class="table-actions-cluster">
              <a href="#modal-timecard-edit" class="btn-icon-link btn-edit-action" title="Редактировать запись" onclick="window.payrollApp.prepareEdit('${item.id}')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </a>
              <button type="button" class="btn-icon-link text-danger btn-delete-action" title="Удалить запись" onclick="window.payrollApp.removeObj('${item.id}')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          `;
        } else {
          cellActions.innerHTML = '<span class="text-subtle" style="font-size: 0.75rem;">Только чтение</span>';
        }
        row.appendChild(cellActions);

      } else {
        // Краткая таблица на дашборде (6 колонок)
        const cellDate = document.createElement('div');
        cellDate.className = 'grid-td';
        cellDate.setAttribute('role', 'cell');
        cellDate.innerHTML = `<strong>${dateStr}</strong><span class="sub-label">${capDay}</span>`;
        row.appendChild(cellDate);

        const cellHours = document.createElement('div');
        cellHours.className = 'grid-td';
        cellHours.setAttribute('role', 'cell');
        cellHours.textContent = `${Number(item.hoursWorked).toFixed(1)} ч`;
        row.appendChild(cellHours);

        const cellOvertime = document.createElement('div');
        cellOvertime.className = 'grid-td';
        cellOvertime.setAttribute('role', 'cell');
        if (item.overtimeHours > 0) {
          cellOvertime.innerHTML = `<span class="status-pill amber">+${item.overtimeHours.toFixed(1)} ч</span>`;
        } else {
          cellOvertime.innerHTML = '<span class="text-subtle">—</span>';
        }
        row.appendChild(cellOvertime);

        const cellPay = document.createElement('div');
        cellPay.className = 'grid-td';
        cellPay.setAttribute('role', 'cell');
        cellPay.textContent = `${Number(item.grossPay).toFixed(2)} BYN`;
        row.appendChild(cellPay);

        const cellStatus = document.createElement('div');
        cellStatus.className = 'grid-td';
        cellStatus.setAttribute('role', 'cell');
        cellStatus.innerHTML = `<span class="status-pill ${statusClass}">${item.status || 'Draft'}</span>`;
        row.appendChild(cellStatus);

        const cellAction = document.createElement('div');
        cellAction.className = 'grid-td grid-td-right';
        cellAction.setAttribute('role', 'cell');
        if (isOwner) {
          cellAction.innerHTML = `<a href="#modal-timecard-edit" class="btn-table-action" onclick="window.payrollApp.prepareEdit('${item.id}')">Изменить</a>`;
        } else {
          cellAction.innerHTML = '<span class="text-subtle" style="font-size: 0.75rem;">Просмотр</span>';
        }
        row.appendChild(cellAction);
      }

      return row;
    }
  }

  /**
   * Класс View для управления пагинацией
   */
  class PaginationView {
    constructor(counterSelector) {
      this.counterEl = typeof document !== 'undefined' ? document.querySelector(counterSelector) : null;
    }

    render(displayedCount, totalCount) {
      if (this.counterEl) {
        this.counterEl.textContent = `Показано ${displayedCount} из ${totalCount} записей`;
      }
    }
  }

  /**
   * Класс View для заполнения опций фильтров (подпункт 1.6)
   */
  class FilterView {
    constructor(statusSelectSelector, authorSelectSelector) {
      this.statusSelect = typeof document !== 'undefined' ? document.querySelector(statusSelectSelector) : null;
    }

    populateOptions(items) {
      if (!this.statusSelect) return;
      const statuses = new Set(['all']);
      items.forEach(i => { if (i.status) statuses.add(i.status); });

      // Сохраняем текущее значение
      const currentVal = this.statusSelect.value;
      this.statusSelect.innerHTML = '';

      const labels = {
        all: 'Все статусы',
        Approved: 'Утвержден (Approved)',
        Submitted: 'На проверке (Submitted)',
        Paid: 'Оплачен (Paid)',
        Draft: 'Черновик (Draft)'
      };

      statuses.forEach(st => {
        const opt = document.createElement('option');
        opt.value = st;
        opt.textContent = labels[st] || st;
        if (st === currentVal) opt.selected = true;
        this.statusSelect.appendChild(opt);
      });
    }
  }

  /**
   * Главный фасадный класс View
   */
  class AppView {
    constructor() {
      this.headerView = new HeaderView();
      this.timecardView = new TimecardListView('.full-timecards-grid', '.timecards-summary-grid');
      this.paginationView = new PaginationView('.pagination-counter-text');
      this.filterView = new FilterView('#tc-status-select');
    }

    render(items, currentUser, totalCount) {
      this.headerView.render(currentUser);
      this.timecardView.render(items, currentUser);
      this.paginationView.render(items.length, totalCount);
      this.filterView.populateOptions(items);
    }

    updateUser(currentUser, currentItems, totalCount) {
      this.headerView.render(currentUser);
      this.timecardView.render(currentItems, currentUser);
    }
  }

  // --------------------------------------------------------------------------
  // 4. ГЛОБАЛЬНЫЙ МОДУЛЬ И ФУНКЦИИ ДЕМОНСТРАЦИИ БИЗНЕС-ЛОГИКИ В КОНСОЛИ
  // --------------------------------------------------------------------------

  // Легко конфигурируемый текущий пользователь (по ТЗ подпункт 1.5)
  let currentUser = 'Иван Аношко'; // Для проверки гостя: setCurrentUser(null)

  // Инициализация модели коллекции и представления
  const collection = new PayrollCollection(ObjInf);
  const view = typeof document !== 'undefined' ? new AppView() : { render: () => {}, updateUser: () => {}, timecardView: { removeItem: () => {}, updateItem: () => {} } };

  // Текущее состояние фильтра и пагинации
  let currentSkip = 0;
  let currentTop = 10;
  let currentFilter = {};

  /**
   * Обновить отображение в DOM на основе текущего состояния
   */
  function refreshView() {
    const items = collection.getObjs(currentSkip, currentTop, currentFilter);
    view.render(items, currentUser, collection.size);
  }

  /**
   * Глобальная функция: добавить новый объект в коллекцию и обновить DOM
   * @param {Object} obj
   * @returns {boolean}
   */
  function addObj(obj) {
    if (!obj || typeof obj !== 'object') {
      console.warn('❌ [addObj] Ошибка: параметр должен быть объектом.');
      return false;
    }

    // Если id не указан — сгенерируем уникальный
    if (!obj.id) {
      obj.id = String(Date.now());
    }
    if (!obj.createdAt) {
      obj.createdAt = new Date();
    }
    if (!obj.author) {
      obj.author = currentUser || 'Иван Аношко';
    }

    const success = collection.addObj(obj);
    if (success) {
      refreshView();
      console.log(`✅ [addObj] Объект успешно добавлен: ID #${obj.id} ("${obj.description.substring(0, 40)}...")`);
    } else {
      console.warn('❌ [addObj] Не удалось добавить объект: ошибка валидации или дубликат ID.', obj);
    }
    return success;
  }

  /**
   * Глобальная функция: удалить объект по id и удалить из DOM
   * @param {string} id
   * @returns {boolean}
   */
  function removeObj(id) {
    const success = collection.removeObj(String(id));
    if (success) {
      view.timecardView.removeItem(String(id));
      refreshView();
      console.log(`🗑️ [removeObj] Объект ID #${id} успешно удален из модели и DOM.`);
    } else {
      console.warn(`❌ [removeObj] Объект с ID #${id} не найден.`);
    }
    return success;
  }

  /**
   * Глобальная функция: изменить объект по id и обновить DOM
   * @param {string} id
   * @param {Object} fields
   * @returns {boolean}
   */
  function editObj(id, fields) {
    const success = collection.editObj(String(id), fields);
    if (success) {
      const updated = collection.getObj(String(id));
      view.timecardView.updateItem(updated, currentUser);
      refreshView();
      console.log(`✏️ [editObj] Объект ID #${id} успешно обновлен:`, fields);
    } else {
      console.warn(`❌ [editObj] Не удалось обновить объект ID #${id}.`);
    }
    return success;
  }

  /**
   * Глобальная функция: получить объекты с фильтром и отобразить в DOM
   * @param {number} [skip=0]
   * @param {number} [top=10]
   * @param {Object} [filterConfig={}]
   * @returns {Array<Object>}
   */
  function showObjs(skip = 0, top = 10, filterConfig = {}) {
    currentSkip = skip;
    currentTop = top;
    currentFilter = filterConfig;
    const items = collection.getObjs(skip, top, filterConfig);
    view.render(items, currentUser, collection.size);
    console.log(`📋 [showObjs] Отображено ${items.length} объектов (skip=${skip}, top=${top}):`, items);
    return items;
  }

  /**
   * Глобальная функция: сменить текущего пользователя (или null для гостя)
   * @param {string|null} user
   */
  function setCurrentUser(user) {
    currentUser = user ? String(user) : null;

    if (typeof document !== 'undefined') {
      if (isAdmin(currentUser)) {
        document.body.classList.add('is-admin-mode');
      } else {
        document.body.classList.remove('is-admin-mode');
        // Если пользователь был на панели админа, но сменил роль на обычного служащего — выкидываем на ошибку
        if (window.location.hash === '#view-admin') {
          console.warn('🛡️ [Security Audit] Права администратора сняты. Перенаправление на #view-error.');
          window.location.hash = '#view-error';
        }
      }
    }

    refreshView();
    console.log(`👤 [setCurrentUser] Текущий пользователь: "${currentUser || 'Гость (не авторизован)'}". Права администратора: ${isAdmin(currentUser) ? 'ДА (HR Admin)' : 'НЕТ (Обычный служащий)'}.`);
  }

  /**
   * Подготовка редактирования в модальном окне
   */
  function prepareEdit(id) {
    const item = collection.getObj(id);
    if (!item) return;

    const modalTitle = document.getElementById('modal-edit-tc-heading');
    if (modalTitle) modalTitle.textContent = `Редактирование табеля #TC-${item.employeeId || '101'}-${item.id}`;

    const dateIn = document.getElementById('tc-edit-d');
    if (dateIn && item.workDate) {
      const d = item.workDate instanceof Date ? item.workDate : new Date(item.workDate);
      dateIn.value = d.toISOString().split('T')[0];
    }

    const hoursIn = document.getElementById('tc-edit-h');
    if (hoursIn) hoursIn.value = item.hoursWorked;

    const form = document.querySelector('#modal-timecard-edit form');
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        const newHours = Number(hoursIn ? hoursIn.value : 8);
        const newDate = dateIn ? new Date(dateIn.value) : item.workDate;
        editObj(item.id, {
          hoursWorked: newHours,
          workDate: newDate,
          description: `Обновлено: ${newHours} ч работы за ${dateIn ? dateIn.value : ''}`
        });
        window.location.hash = '#view-timecards';
      };
    }
  }

  // --------------------------------------------------------------------------
  // 5. АВТОМАТИЧЕСКИЙ ТЕСТОВЫЙ НАБОР ДЛЯ КОНСОЛИ БРАУЗЕРА (ДЛЯ ПРЕПОДАВАТЕЛЯ)
  // --------------------------------------------------------------------------
  function testCollection() {
    console.group('%c🚀 [АИС «Начисление зарплаты»] Проверка методов ES6 класса коллекции (Лаб 6.a & 6.b)', 'color: #1e40af; font-size: 14px; font-weight: bold;');

    console.log('%c1. Инициализация коллекции из 25 объектов ObjInf:', 'font-weight: bold; color: #0f766e;');
    console.log(`Размер коллекции: ${collection.size} элементов. Пример первого элемента:`, collection.getObj('1'));

    console.log('%c2. Тестирование getObjs(skip, top) — пагинация:', 'font-weight: bold; color: #0f766e;');
    const page1 = collection.getObjs(0, 5);
    console.log('Первые 5 элементов (skip=0, top=5):', page1.map(i => `#${i.id}: ${i.author} (${i.hoursWorked}ч)`));
    const page2 = collection.getObjs(5, 5);
    console.log('Следующие 5 элементов (skip=5, top=5):', page2.map(i => `#${i.id}: ${i.author} (${i.hoursWorked}ч)`));

    console.log('%c3. Тестирование getObjs с фильтрацией:', 'font-weight: bold; color: #0f766e;');
    const filterByAuthor = collection.getObjs(0, 10, { author: 'Алена Васильева' });
    console.log('Фильтр { author: "Алена Васильева" }:', filterByAuthor.length, 'найдено записей.');

    const filterByStatus = collection.getObjs(0, 10, { status: 'Submitted' });
    console.log('Фильтр { status: "Submitted" }:', filterByStatus.length, 'найдено записей со статусом Submitted.');

    console.log('%c4. Тестирование getObj(id):', 'font-weight: bold; color: #0f766e;');
    console.log('getObj("3") [валидный]:', collection.getObj('3'));
    console.log('getObj("99999") [несуществующий id]:', collection.getObj('99999'));

    console.log('%c5. Тестирование validateObj(obj):', 'font-weight: bold; color: #0f766e;');
    const validTestObj = {
      id: 'test-1',
      description: 'Корректный тестовый табель',
      createdAt: new Date(),
      author: 'Тестовый Сотрудник',
      hoursWorked: 8.0
    };
    console.log('validateObj(валидный) ->', PayrollCollection.validateObj(validTestObj), '(ожидается true)');

    const invalidObj1 = { id: '', description: 'Нет ID' };
    console.log('validateObj(пустой id) ->', PayrollCollection.validateObj(invalidObj1), '(ожидается false)');

    const invalidObj2 = { id: 'test-2', description: 'a'.repeat(250), createdAt: new Date(), author: 'Test' };
    console.log('validateObj(description > 200) ->', PayrollCollection.validateObj(invalidObj2), '(ожидается false)');

    const invalidObj3 = { id: 'test-3', description: 'Невалидные часы', createdAt: new Date(), author: 'Test', hoursWorked: 35 };
    console.log('validateObj(hoursWorked > 24) ->', PayrollCollection.validateObj(invalidObj3), '(ожидается false)');

    console.log('%c6. Тестирование addObj(obj):', 'font-weight: bold; color: #0f766e;');
    const added = collection.addObj({
      id: 'test-add-1',
      description: 'Успешно добавленный объект',
      createdAt: new Date(),
      author: 'Иван Аношко',
      hoursWorked: 8.0,
      hourlyRate: 25.50
    });
    console.log('addObj(валидный) ->', added, 'Новый размер коллекции:', collection.size);

    const duplicateAdd = collection.addObj({
      id: 'test-add-1', // дубликат!
      description: 'Повторный ID',
      createdAt: new Date(),
      author: 'Иван Аношко'
    });
    console.log('addObj(дублирующий id "test-add-1") ->', duplicateAdd, '(ожидается false)');

    console.log('%c7. Тестирование editObj(id, fields):', 'font-weight: bold; color: #0f766e;');
    const edited = collection.editObj('test-add-1', {
      description: 'Обновленное описание табеля',
      hoursWorked: 10.0,
      id: 'hacked-id', // попытка сменить id
      author: 'Чужой Автор' // попытка сменить автора
    });
    console.log('editObj("test-add-1") ->', edited);
    const checkedEdit = collection.getObj('test-add-1');
    console.log('Проверка: id остался прежним:', checkedEdit.id === 'test-add-1', '| автор остался прежним:', checkedEdit.author === 'Иван Аношко', '| часы обновлены:', checkedEdit.hoursWorked === 10);

    console.log('%c8. Тестирование removeObj(id):', 'font-weight: bold; color: #0f766e;');
    const removed = collection.removeObj('test-add-1');
    console.log('removeObj("test-add-1") ->', removed, '| Повторный getObj ->', collection.getObj('test-add-1'));

    console.log('%c9. Тестирование addAll(objs):', 'font-weight: bold; color: #0f766e;');
    const bulkTest = [
      { id: 'bulk-1', description: 'Bulk 1', createdAt: new Date(), author: 'Tester', hoursWorked: 8 },
      { id: 'bulk-2', description: 'Bulk 2', createdAt: new Date(), author: 'Tester', hoursWorked: 8 },
      { id: '', description: 'Invalid Bulk' } // невалидный!
    ];
    const unaddedList = collection.addAll(bulkTest);
    console.log('addAll результат: не добавлено:', unaddedList.length, 'объекта. Всего в коллекции:', collection.size);

    // Удаляем тестовые элементы bulk
    collection.removeObj('bulk-1');
    collection.removeObj('bulk-2');

    console.log('%c10. Глобальные функции DOM API (пункт 3):', 'font-weight: bold; color: #0f766e;');
    console.log('Доступны в консоли браузера:');
    console.log('● addObj(obj) — добавить запись в модель и DOM');
    console.log('● removeObj(id) — удалить запись из модели и DOM');
    console.log('● editObj(id, fields) — изменить запись в модели и DOM');
    console.log('● showObjs(skip, top, filterConfig) — фильтрация/пагинация в DOM');
    console.log('● setCurrentUser(userName) — переключить пользователя (или null для гостя)');

    console.groupEnd();
  }

  // --------------------------------------------------------------------------
  // 6. ИНИЦИАЛИЗАЦИЯ И СВЯЗЫВАНИЕ СОБЫТИЙ ПРИ ЗАГРУЗКЕ DOM
  // --------------------------------------------------------------------------
  function initApp() {

    // Маршрутный страж (Security Route Guard):
    // Блокирует переход на #view-admin для любых пользователей, кроме Администратора!
    function checkRouteAccess() {
      if (window.location.hash === '#view-admin') {
        if (!isAdmin(currentUser)) {
          console.warn(`🛡️ [Security Guard] Доступ к #view-admin заблокирован для пользователя "${currentUser || 'Гость'}". Доступ разрешен только Администратору! Перенаправление на #view-error.`);
          window.location.hash = '#view-error';
        }
      }
    }
    window.addEventListener('hashchange', checkRouteAccess);
    checkRouteAccess();

    // Первичный рендеринг данных через DOM API
    refreshView();

    // Запуск консольных тестов
    testCollection();

    // Связываем отправку формы фильтрации с showObjs
    const filterForm = document.querySelector('.toolbar-filter-form');
    if (filterForm) {
      filterForm.onsubmit = function (e) {
        e.preventDefault();
        const statusVal = document.getElementById('tc-status-select')?.value || 'all';
        const keywordVal = document.getElementById('tc-keyword')?.value || '';
        showObjs(0, 10, {
          status: statusVal,
          description: keywordVal
        });
      };

      filterForm.onreset = function () {
        setTimeout(() => {
          showObjs(0, 10, {});
        }, 50);
      };
    }

    // Связываем кнопки сортировки
    const sortPills = document.querySelectorAll('.sort-pill');
    sortPills.forEach(pill => {
      pill.onclick = function (e) {
        e.preventDefault();
        sortPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const text = pill.textContent.trim();
        if (text.includes('По дате ↓')) {
          showObjs(0, 10, { ...currentFilter, sortBy: 'createdAt', sortOrder: 'desc' });
        } else if (text.includes('По дате ↑')) {
          showObjs(0, 10, { ...currentFilter, sortBy: 'createdAt', sortOrder: 'asc' });
        } else if (text.includes('По часам')) {
          showObjs(0, 10, { ...currentFilter, sortBy: 'hoursWorked', sortOrder: 'desc' });
        } else if (text.includes('По статусу')) {
          showObjs(0, 10, { ...currentFilter, sortBy: 'status', sortOrder: 'asc' });
        }
      };
    });

    // Кнопка «Загрузить еще 10 записей»
    const loadMoreBtn = document.querySelector('.btn-load-more');
    if (loadMoreBtn) {
      loadMoreBtn.onclick = function () {
        currentTop += 10;
        refreshView();
        console.log(`📄 Загружено до ${currentTop} записей.`);
      };
    }

    // Форма добавления нового табеля
    const addTimecardForm = document.querySelector('#modal-timecard-add form');
    if (addTimecardForm) {
      addTimecardForm.onsubmit = function (e) {
        e.preventDefault();
        const dateVal = document.getElementById('tc-add-date')?.value || new Date().toISOString().split('T')[0];
        const hoursVal = Number(document.getElementById('tc-add-hours')?.value || 8);
        const projectVal = document.getElementById('tc-add-project')?.value || 'Общие задачи';

        const newTimecard = {
          id: String(Date.now()),
          description: `Отработано: ${hoursVal} ч. Проект: ${projectVal}`,
          createdAt: new Date(),
          workDate: new Date(dateVal),
          author: currentUser || 'Иван Аношко',
          hoursWorked: hoursVal,
          hourlyRate: 25.50,
          status: 'Submitted',
          department: 'IT Департамент',
          employeeId: '101',
          project: projectVal
        };

        addObj(newTimecard);
        window.location.hash = '#view-timecards';
      };
    }

    // Быстрая смена ролей в модальном окне авторизации
    const rolePresetSelect = document.getElementById('f-role-preset');
    if (rolePresetSelect) {
      rolePresetSelect.onchange = function () {
        const val = this.value;
        const loginIn = document.getElementById('f-login');
        if (val === 'hourly') {
          if (loginIn) loginIn.value = 'ivan.anoshko@company.com';
          setCurrentUser('Иван Аношко');
        } else if (val === 'salaried') {
          if (loginIn) loginIn.value = 'a.vasilieva@company.com';
          setCurrentUser('Алена Васильева');
        } else if (val === 'commissioned') {
          if (loginIn) loginIn.value = 'd.kovalev@company.com';
          setCurrentUser('Дмитрий Ковалев');
        } else if (val === 'admin') {
          if (loginIn) loginIn.value = 'admin@company.com';
          setCurrentUser('Администратор');
        }
      };
    }

    const loginForm = document.querySelector('#modal-login form');
    if (loginForm) {
      loginForm.onsubmit = function (e) {
        e.preventDefault();
        const selectedRole = rolePresetSelect ? rolePresetSelect.value : 'hourly';
        let name = 'Иван Аношко';
        if (selectedRole === 'salaried') name = 'Алена Васильева';
        if (selectedRole === 'commissioned') name = 'Дмитрий Ковалев';
        if (selectedRole === 'admin') name = 'Администратор';

        setCurrentUser(name);
        window.location.hash = '#view-dashboard';
      };
    }
  }

  // --------------------------------------------------------------------------
  // 7. ЭКСПОРТ В ГЛОБАЛЬНУЮ ОБЛАСТЬ ВИДИМОСТИ (WINDOW / GLOBAL)
  // --------------------------------------------------------------------------
  const appExports = {
    PayrollCollection,
    ObjInf,
    collection,
    view,
    addObj,
    removeObj,
    editObj,
    showObjs,
    setCurrentUser,
    prepareEdit,
    isAdmin,
    testCollection,
    get currentUser() { return currentUser; }
  };

  // Экспорт в глобальный модуль window.payrollApp и отдельные функции
  if (typeof window !== 'undefined') {
    window.payrollApp = appExports;
    window.PayrollCollection = PayrollCollection;
    window.addObj = addObj;
    window.removeObj = removeObj;
    window.editObj = editObj;
    window.showObjs = showObjs;
    window.setCurrentUser = setCurrentUser;

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }

  // Экспорт для Node.js (при тестировании)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = appExports;
  }

})(typeof window !== 'undefined' ? window : globalThis);
