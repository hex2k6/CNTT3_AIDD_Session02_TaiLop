const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null) {
    const match = typeof due === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(due) : null;
    if (!match) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(0);
    date.setUTCFullYear(year, month - 1, day);
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
  }
  const maxId = list.reduce((max, task) => {
    const match = /^T(\d+)$/.exec(task.id);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  const task = { id: 'T' + (maxId + 1), title: trimmedTitle, due: due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
