/**
 * ============================================================================
 * АИС «Система начисления зарплаты» (PayrollHub)
 * Лабораторная работа № 7:
 * 1. LocalStorage + JSON (хранение состояния после перезагрузки)
 * 2. События (Event): формы submit, делегирование событий
 * 3. MVC — Контроллер (чистый IIFE, ничего лишнего в глобальной области)
 *
 * Студент: Степаненко Максим Юрьевич, 3 курс, 6 группа ФПМИ БГУ
 * Преподаватель: Зенько Татьяна Алексеевна
 * ============================================================================
 */

/* eslint-disable no-console */

(function (window) {
  'use strict';

  // --------------------------------------------------------------------------
  // МОДЕЛЬ (MODEL LAYER MVC) — ES6 класс коллекции с localStorage
  // --------------------------------------------------------------------------

  class PayrollCollection {
    /** Приватное поле для хранения списка информации */
    _objs = [];

    /** Ключ для localStorage */
    static STORAGE_KEY = 'payrollhub_objinf';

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
     * Сохранить коллекцию в localStorage (JSON).
     * Вызывается при изменении состояния коллекции.
     */
    save() {
      try {
        const serializable = this._objs.map(item => ({
          ...item,
          createdAt: item.createdAt instanceof Date ? item.createdAt.toISOString() : item.createdAt,
          workDate: item.workDate instanceof Date ? item.workDate.toISOString() : item.workDate
        }));
        localStorage.setItem(PayrollCollection.STORAGE_KEY, JSON.stringify(serializable));
      } catch (err) {
        console.warn('⚠️ [PayrollCollection.save] Не удалось сохранить в localStorage:', err.message);
      }
      return this;
    }

    /**
     * Восстановить коллекцию из localStorage (JSON).
     * Вызывается единожды на старте.
     * @returns {boolean} true если данные восстановлены, false если хранилище пустое
     */
    restore() {
      try {
        const raw = localStorage.getItem(PayrollCollection.STORAGE_KEY);
        if (!raw) {
          return false;
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          return false;
        }

        this._objs = parsed.map(item => ({
          ...item,
          createdAt: new Date(item.createdAt),
          workDate: item.workDate ? new Date(item.workDate) : undefined
        }));

        return true;
      } catch (err) {
        console.warn('⚠️ [PayrollCollection.restore] Не удалось восстановить из localStorage:', err.message);
        return false;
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

      if (typeof obj.id !== 'string' || obj.id.trim().length === 0) {
        return false;
      }

      if (typeof obj.description !== 'string' || obj.description.trim().length === 0 || obj.description.length >= 200) {
        return false;
      }

      if (!(obj.createdAt instanceof Date) || isNaN(obj.createdAt.getTime())) {
        return false;
      }

      if (typeof obj.author !== 'string' || obj.author.trim().length === 0) {
        return false;
      }

      if (obj.photoLink !== undefined && obj.photoLink !== null && typeof obj.photoLink !== 'string') {
        return false;
      }

      if (obj.hoursWorked !== undefined) {
        if (typeof obj.hoursWorked !== 'number' || isNaN(obj.hoursWorked) || obj.hoursWorked < 0.5 || obj.hoursWorked > 24) {
          return false;
        }
      }

      return true;
    }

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

      // Фильтрация по автору
      if (filterConfig.author && typeof filterConfig.author === 'string') {
        const authorFilter = filterConfig.author.trim().toLowerCase();
        result = result.filter(item => item.author && item.author.toLowerCase().includes(authorFilter));
      }

      // Фильтрация по описанию
      if (filterConfig.description && typeof filterConfig.description === 'string') {
        const descFilter = filterConfig.description.trim().toLowerCase();
        result = result.filter(item => item.description && item.description.toLowerCase().includes(descFilter));
      }

      // Фильтрация по статусу
      if (filterConfig.status && typeof filterConfig.status === 'string' && filterConfig.status !== 'all') {
        const statusFilter = filterConfig.status.toLowerCase();
        result = result.filter(item => item.status && item.status.toLowerCase() === statusFilter);
      }

      // Фильтрация по отделу
      if (filterConfig.department && typeof filterConfig.department === 'string' && filterConfig.department !== 'all') {
        const deptFilter = filterConfig.department.toLowerCase();
        result = result.filter(item => item.department && item.department.toLowerCase() === deptFilter);
      }

      // Фильтрация по табельному номеру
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

      // Сортировка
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

      if (this._objs.some(item => item.id === obj.id)) {
        return false;
      }

      const newObj = this._enrichPayData(this._clone(obj));
      this._objs.push(newObj);
      this.save();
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

      const candidate = {
        ...current,
        ...fieldsToUpdate,
        id: current.id,
        author: current.author,
        createdAt: current.createdAt
      };

      if (!this.validateObj(candidate)) {
        return false;
      }

      this._objs[index] = this._enrichPayData(candidate);
      this.save();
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
      this.save();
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
      this.save();
    }

    /** Получить общее количество элементов в коллекции. */
    get size() {
      return this._objs.length;
    }

    /** Вспомогательный метод поиска индекса по id. @private */
    _findIdx(id) {
      return this._objs.findIndex(item => item.id === id);
    }

    /** Вспомогательный метод глубокого клонирования. @private */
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

    /** Вспомогательный метод расчета сверхурочных и оплаты. @private */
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
  // НАЧАЛЬНЫЕ ДАННЫЕ ObjInf (минимум 20 объектов)
  // --------------------------------------------------------------------------

  const DEFAULT_OBJINF = [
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
      grossPay: 280.50,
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
      grossPay: 437.50,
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
      grossPay: 242.25,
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
  // ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
  // --------------------------------------------------------------------------

  const isAdmin = (user) => {
    if (!user || typeof user !== 'string') return false;
    const lower = user.trim().toLowerCase();
    return lower.includes('администратор') || lower.includes('admin');
  };

  const formatDate = (value) => {
    const d = value instanceof Date ? value : new Date(value);
    return isNaN(d.getTime()) ? '—' : d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatMoney = (value) => {
    const n = Number(value) || 0;
    return n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // --------------------------------------------------------------------------
  // СЛОЙ ОТОБРАЖЕНИЯ (VIEW LAYER)
  // --------------------------------------------------------------------------

  class HeaderView {
    constructor() {
      this.userNameEl = document.querySelector('.user-display-name');
      this.userRoleEl = document.querySelector('.user-display-role');
      this.userAvatarEl = document.querySelector('.user-avatar-circle');
      this.adminTabLink = document.querySelector('.nav-tab-admin');
    }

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

      // Ролевой контроль вкладки «Панель администратора»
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

      // Кнопки добавления (доступны только авторизованным)
      const addButtons = document.querySelectorAll('.page-header-actions .btn-primary');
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

  class TimecardListView {
    constructor(fullContainerSelector, summaryContainerSelector) {
      this.fullContainer = document.querySelector(fullContainerSelector);
      this.summaryContainer = document.querySelector(summaryContainerSelector);
    }

    render(items, currentUser = null) {
      if (this.fullContainer) {
        this._renderList(this.fullContainer, items, currentUser, true);
      }
      if (this.summaryContainer) {
        this._renderList(this.summaryContainer, items.slice(0, 3), currentUser, false);
      }
    }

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

    updateItem(item, currentUser = null) {
      if (this.fullContainer) {
        const oldRow = this.fullContainer.querySelector(`[data-id="${item.id}"]`);
        if (oldRow) {
          const newRow = this._buildRow(item, currentUser, true);
          this.fullContainer.replaceChild(newRow, oldRow);
        }
      }
    }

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

    _buildRow(item, currentUser, isFullTable) {
      const row = document.createElement('div');
      row.className = 'grid-body-row';
      row.setAttribute('role', 'row');
      row.setAttribute('data-id', item.id);

      if (item.overtimeHours > 0) {
        row.classList.add('row-accent-overtime');
      }

      const d = item.workDate instanceof Date ? item.workDate : new Date(item.workDate || item.createdAt);
      const dateStr = formatDate(d);
      const dayOfWeek = d.toLocaleDateString('ru-RU', { weekday: 'long' });
      const capDay = dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1);

      let statusClass = 'blue';
      if (item.status === 'Approved') statusClass = 'green';
      if (item.status === 'Submitted') statusClass = 'blue';
      if (item.status === 'Paid') statusClass = 'purple';
      if (item.status === 'Draft') statusClass = 'amber';

      const isOwner = currentUser && (currentUser === item.author || currentUser.toLowerCase().includes('администратор') || currentUser.toLowerCase().includes('admin'));

      if (isFullTable) {
        // Полная таблица (7 колонок)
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
        cellPay.textContent = `${formatMoney(item.grossPay)} BYN`;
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
              <a href="#modal-timecard-edit" class="btn-icon-link btn-edit-action" data-id="${item.id}" title="Редактировать запись">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </a>
              <button type="button" class="btn-icon-link text-danger btn-delete-action" data-id="${item.id}" title="Удалить запись">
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
        cellPay.textContent = `${formatMoney(item.grossPay)} BYN`;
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
          cellAction.innerHTML = `<a href="#modal-timecard-edit" class="btn-table-action btn-edit-action" data-id="${item.id}">Изменить</a>`;
        } else {
          cellAction.innerHTML = '<span class="text-subtle" style="font-size: 0.75rem;">Просмотр</span>';
        }
        row.appendChild(cellAction);
      }

      return row;
    }
  }

  class PaginationView {
    constructor(counterSelector) {
      this.counterEl = document.querySelector(counterSelector);
    }

    render(displayedCount, totalCount) {
      if (this.counterEl) {
        this.counterEl.textContent = `Показано ${displayedCount} из ${totalCount} записей`;
      }
    }
  }

  class FilterView {
    constructor(statusSelectSelector) {
      this.statusSelect = document.querySelector(statusSelectSelector);
    }

    populateOptions(items) {
      if (!this.statusSelect) return;
      const statuses = new Set(['all']);
      items.forEach(i => { if (i.status) statuses.add(i.status); });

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
  // КОНТРОЛЛЕР (CONTROLLER LAYER MVC) — чистый IIFE
  // --------------------------------------------------------------------------

  const AppController = (() => {
    'use strict';

    // Состояние (не попадает в глобальную область)
    let currentUser = null;
    let currentSkip = 0;
    let currentTop = 10;
    let currentFilter = {};
    let editTargetId = null;

    // Модель и Представление
    const collection = new PayrollCollection(DEFAULT_OBJINF);
    const view = new AppView();

    // ------------------------------------------------------------------
    // Восстановление из localStorage (единожды на старте)
    // ------------------------------------------------------------------
    const restored = collection.restore();
    if (!restored) {
      // Если хранилище пустое — заполняем стартовым набором и сохраняем
      collection.addAll(DEFAULT_OBJINF);
      collection.save();
      console.log('📦 [AppController] localStorage пуст — заполнен стартовый набор ObjInf и сохранен.');
    } else {
      console.log('📦 [AppController] Данные восстановлены из localStorage:', collection.size, 'записей.');
    }

    // ------------------------------------------------------------------
    // Вспомогательные методы контроллера
    // ------------------------------------------------------------------

    const refreshView = () => {
      const items = collection.getObjs(currentSkip, currentTop, currentFilter);
      view.render(items, currentUser, collection.size);
    };

    const showError = (message) => {
      console.warn('⚠️ [AppController]', message);
      const errorScreen = document.getElementById('view-error');
      if (errorScreen) {
        const subtext = errorScreen.querySelector('.error-subtext');
        if (subtext) subtext.textContent = message;
      }
      window.location.hash = '#view-error';
    };

    const setCurrentUser = (user) => {
      currentUser = user ? String(user) : null;
      if (!currentUser) {
        document.body.classList.remove('is-admin-mode');
      } else if (isAdmin(currentUser)) {
        document.body.classList.add('is-admin-mode');
      } else {
        document.body.classList.remove('is-admin-mode');
        if (window.location.hash === '#view-admin') {
          window.location.hash = '#view-error';
        }
      }
      refreshView();
      console.log(`👤 [AppController] Пользователь: "${currentUser || 'Гость'}". Админ: ${isAdmin(currentUser)}`);
    };

    const closeModal = (modalId) => {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = 'none';
        window.location.hash = '#app-root';
      }
    };

    // ------------------------------------------------------------------
    // Глобальные функции для консоли (безопасный экспорт)
    // ------------------------------------------------------------------

    const publicAPI = {
      setCurrentUser,
      addObj(obj) {
        if (!obj || typeof obj !== 'object') {
          console.warn('❌ [addObj] Параметр должен быть объектом.');
          return false;
        }
        if (!obj.id) obj.id = String(Date.now());
        if (!obj.createdAt) obj.createdAt = new Date();
        if (!obj.author) obj.author = currentUser || 'Иван Аношко';

        const success = collection.addObj(obj);
        if (success) {
          refreshView();
          console.log(`✅ [addObj] Объект добавлен: ID #${obj.id}`);
        } else {
          console.warn('❌ [addObj] Ошибка валидации или дубликат ID.', obj);
        }
        return success;
      },
      removeObj(id) {
        const success = collection.removeObj(String(id));
        if (success) {
          view.timecardView.removeItem(String(id));
          refreshView();
          console.log(`🗑️ [removeObj] Объект ID #${id} удален.`);
        } else {
          console.warn(`❌ [removeObj] Объект #${id} не найден.`);
        }
        return success;
      },
      editObj(id, fields) {
        const success = collection.editObj(String(id), fields);
        if (success) {
          const updated = collection.getObj(String(id));
          view.timecardView.updateItem(updated, currentUser);
          refreshView();
          console.log(`✏️ [editObj] Объект ID #${id} обновлен.`);
        } else {
          console.warn(`❌ [editObj] Не удалось обновить объект #${id}.`);
        }
        return success;
      },
      showObjs(skip = 0, top = 10, filterConfig = {}) {
        currentSkip = skip;
        currentTop = top;
        currentFilter = filterConfig;
        refreshView();
        console.log(`📋 [showObjs] Отображено ${collection.getObjs(skip, top, filterConfig).length} объектов.`);
      },
      prepareEdit(id) {
        const item = collection.getObj(id);
        if (!item) return;

        const modalTitle = document.getElementById('modal-edit-tc-heading');
        if (modalTitle) modalTitle.textContent = `Редактирование табеля #TC-${item.employeeId || '101'}-${item.id}`;

        const editId = document.getElementById('tc-edit-id');
        if (editId) editId.value = item.id;

        const dateIn = document.getElementById('tc-edit-d');
        if (dateIn && item.workDate) {
          const wd = item.workDate instanceof Date ? item.workDate : new Date(item.workDate);
          dateIn.value = wd.toISOString().split('T')[0];
        }

        const hoursIn = document.getElementById('tc-edit-h');
        if (hoursIn) hoursIn.value = item.hoursWorked;

        editTargetId = id;
      },
      closeModal(modalId) {
        closeModal(modalId);
      },
      removeTimecardFromModal(id) {
        collection.removeObj(id);
        view.timecardView.removeItem(id);
        refreshView();
        console.log(`🗑️ [removeTimecardFromModal] Удален ID #${id}.`);
      },
      get currentUser() { return currentUser; },
      get isAdmin() { return isAdmin(currentUser); },
      get size() { return collection.size; }
    };

    // ------------------------------------------------------------------
    // СОБЫТИЯ:フォーム submit и делегирование
    // ------------------------------------------------------------------

    const bindEvents = () => {
      // --- Форма авторизации (submit) ---
      const loginForm = document.getElementById('loginForm');
      if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const roleSelect = document.getElementById('f-role-preset');
          const role = roleSelect ? roleSelect.value : 'hourly';
          let name = 'Иван Аношко';
          if (role === 'salaried') name = 'Алена Васильева';
          if (role === 'commissioned') name = 'Дмитрий Ковалев';
          if (role === 'admin') name = 'Администратор';
          setCurrentUser(name);
          closeModal('modal-login');
          window.location.hash = '#view-dashboard';
        });
      }

      // --- Форма добавления табеля (submit) ---
      const timecardAddForm = document.getElementById('timecardAddForm');
      if (timecardAddForm) {
        timecardAddForm.addEventListener('submit', (e) => {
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

          if (collection.addObj(newTimecard)) {
            view.timecardView.prependItem(newTimecard, currentUser);
            refreshView();
            console.log(`✅ [Form] Табель добавлен: ID #${newTimecard.id}`);
          } else {
            showError('Не удалось добавить табель: ошибка валидации.');
          }
          closeModal('modal-timecard-add');
        });
      }

      // --- Форма редактирования табеля (submit) ---
      const timecardEditForm = document.getElementById('timecardEditForm');
      if (timecardEditForm) {
        timecardEditForm.addEventListener('submit', (e) => {
          e.preventDefault();
          if (!editTargetId) return;

          const dateVal = document.getElementById('tc-edit-d')?.value || new Date().toISOString().split('T')[0];
          const hoursVal = Number(document.getElementById('tc-edit-h')?.value || 8);

          if (collection.editObj(editTargetId, {
            hoursWorked: hoursVal,
            workDate: new Date(dateVal),
            description: `Обновлено: ${hoursVal} ч работы за ${dateVal}`
          })) {
            const updated = collection.getObj(editTargetId);
            view.timecardView.updateItem(updated, currentUser);
            refreshView();
            console.log(`✏️ [Form] Табель #${editTargetId} обновлен.`);
          } else {
            showError('Не удалось обновить табель.');
          }
          editTargetId = null;
          closeModal('modal-timecard-edit');
        });
      }

      // --- Форма добавления сотрудника (submit) ---
      const employeeAddForm = document.getElementById('employeeAddForm');
      if (employeeAddForm) {
        employeeAddForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const fio = document.getElementById('emp-fio')?.value || '';
          const empId = document.getElementById('emp-num')?.value || '';
          const addr = document.getElementById('emp-addr')?.value || '';
          const country = document.getElementById('emp-country-sel')?.value || 'BY';
          const category = document.getElementById('emp-category-sel')?.value || 'hourly';
          const rate = Number(document.getElementById('emp-rate-in')?.value || 0);
          const commission = Number(document.getElementById('emp-comm-sel')?.value || 0);
          const payment = document.getElementById('emp-pay-sel')?.value || 'bank';

          if (!fio || !empId || !addr) {
            showError('Заполните все обязательные поля.');
            return;
          }

          const newEmp = {
            id: String(empId),
            description: `Сотрудник: ${fio}. Категория: ${category}. Канал выплаты: ${payment}.`,
            createdAt: new Date(),
            author: currentUser || 'Администратор',
            photoLink: '',
            workDate: new Date(),
            hoursWorked: rate > 0 ? 8 : 0,
            hourlyRate: rate,
            grossPay: rate,
            status: 'Approved',
            department: country === 'BY' ? 'IT Департамент' : 'Филиал ' + country,
            employeeId: String(empId),
            project: 'Кадровый учет'
          };

          if (collection.addObj(newEmp)) {
            refreshView();
            console.log(`✅ [Form] Сотрудник добавлен: ${fio} (ID #${empId})`);
          } else {
            showError('Не удалось добавить сотрудника: дубликат ID или ошибка валидации.');
          }
          closeModal('modal-employee-add');
        });
      }

      // --- Форма заявки на отпуск (submit) ---
      const vacationAddForm = document.getElementById('vacationAddForm');
      if (vacationAddForm) {
        vacationAddForm.addEventListener('submit', (e) => {
          e.preventDefault();
          console.log('✅ [Form] Заявление на отпуск подано.');
          closeModal('modal-vacation-add');
        });
      }

      // --- Форма фильтрации табелей (submit) ---
      const filterForm = document.getElementById('filterForm');
      if (filterForm) {
        filterForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const statusVal = document.getElementById('tc-status-select')?.value || 'all';
          const keywordVal = document.getElementById('tc-keyword')?.value || '';
          currentSkip = 0;
          currentTop = 10;
          currentFilter = { status: statusVal, description: keywordVal };
          refreshView();
        });

        filterForm.addEventListener('reset', () => {
          setTimeout(() => {
            currentSkip = 0;
            currentTop = 10;
            currentFilter = {};
            refreshView();
          }, 50);
        });
      }

      // --- Форма фильтрации администратора (submit) ---
      const adminFilterForm = document.getElementById('adminFilterForm');
      if (adminFilterForm) {
        adminFilterForm.addEventListener('submit', (e) => {
          e.preventDefault();
          currentSkip = 0;
          currentTop = 10;
          const keyword = document.getElementById('adm-search-input')?.value || '';
          currentFilter = { description: keyword };
          refreshView();
        });
      }

      // --- Кнопки сортировки (делегирование через контейнер) ---
      const sortGroups = document.querySelectorAll('.sort-pill-group');
      sortGroups.forEach(group => {
        group.addEventListener('click', (e) => {
          const pill = e.target.closest('.sort-pill');
          if (!pill) return;
          e.preventDefault();

          const active = group.querySelector('.sort-pill.active');
          if (active) active.classList.remove('active');
          pill.classList.add('active');

          const sortStr = pill.getAttribute('data-sort') || 'createdAt:desc';
          const [sortBy, sortOrder] = sortStr.split(':');
          currentSkip = 0;
          currentFilter = { ...currentFilter, sortBy, sortOrder };
          refreshView();
        });
      });

      // --- Кнопка "Загрузить еще" (пагинация) ---
      const loadMoreBtn = document.getElementById('btnLoadMore');
      if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
          currentTop += 10;
          refreshView();
          console.log(`📄 Загружено до ${currentTop} записей.`);
        });
      }

      // --- Делегирование событий для динамического контента (редактирование/удаление) ---
      const timecardsContainer = document.querySelector('.full-timecards-grid');
      if (timecardsContainer) {
        timecardsContainer.addEventListener('click', (e) => {
          const editBtn = e.target.closest('.btn-edit-action');
          if (editBtn) {
            e.preventDefault();
            const id = editBtn.getAttribute('data-id');
            publicAPI.prepareEdit(id);
            return;
          }

          const deleteBtn = e.target.closest('.btn-delete-action');
          if (deleteBtn) {
            e.preventDefault();
            const id = deleteBtn.getAttribute('data-id');
            const item = collection.getObj(id);
            const nameEl = document.getElementById('modal-del-item-name');
            if (nameEl) nameEl.textContent = item ? `Удалить запись #TC-${item.employeeId || '101'}-${item.id}?` : 'Удалить запись?';
            const confirmBtn = document.getElementById('btnConfirmDelete');
            if (confirmBtn) {
              confirmBtn.onclick = () => {
                publicAPI.removeObj(id);
                closeModal('modal-confirm-delete');
              };
            }
            window.location.hash = '#modal-confirm-delete';
          }
        });
      }

      // --- Маршрутный страж (хэш-роутинг) ---
      const checkRouteAccess = () => {
        if (window.location.hash === '#view-admin') {
          if (!isAdmin(currentUser)) {
            console.warn(`🛡️ [Route Guard] Доступ к админке заблокирован для "${currentUser || 'Гость'}".`);
            window.location.hash = '#view-error';
          }
        }
      };

      window.addEventListener('hashchange', checkRouteAccess);
      checkRouteAccess();

      // Первичный рендеринг
      refreshView();
    };

    // ------------------------------------------------------------------
    // Инициализация при загрузке DOM
    // ------------------------------------------------------------------

    const init = () => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindEvents);
      } else {
        bindEvents();
      }
    };

    init();

    // Экспортируем только необходимое в window.payrollApp (для отладки/преподавателя)
    window.payrollApp = publicAPI;

  })();

})(typeof window !== 'undefined' ? window : globalThis);
