import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [country, setCountry] = useState("all");
  const [age, setAge] = useState("all");

  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=100")
      .then((respone) => {
        if (!respone.ok) {
          throw new Error();
        }
        return respone.json();
      })
      .then((data) => {
        setUsers(data.results);
        console.log(data.results);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const filtredUsers = users.filter((user) => {
    const firstName = user.name.first;
    const lastName = user.name.last;
    const fullName = `${firstName} ${lastName}`;

    const matchesSearch =
      fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesGender = gender === "all" || user.gender === gender;

    const matchesCountry =
      country === "all" || user.location.country === country;

    const matchesAge = age === "all" || user.dob.age == age;

    return matchesSearch && matchesGender && matchesCountry && matchesAge;
  });

  const usersPerPage = 6;

  const totalPages = Math.ceil(filtredUsers.length / usersPerPage);

  const currentUsers = filtredUsers.slice(
    (page - 1) * usersPerPage,
    page * usersPerPage,
  );

  const countries = [...new Set(users.map((user) => user.location.country))];

  const ages = [...new Set(users.map((user) => user.dob.age))];

  if (loading) {
    return <h2>Загрузка пользователей</h2>;
  }

  if (error) {
    return <h2>Ошибка, пользователи не найдены</h2>;
  }

  return (
    <>
      <section className="users">
        <div className="container">
          <h1>Страница пользователей</h1>
          <div className="users__actions">
            <h2>Найдите нужного пользователя</h2>
            <fieldset className="users__actions-fieldset">
              <label className="users__actions-label">
                Введите имя или почту пользователя:
                <input
                  type="text"
                  placeholder="Поиск пользователя по имени"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                />
              </label>
              <label className="users__actions-label">
                Выберите гендер пользователя:
                <select
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">Любой</option>
                  <option value="male">Мужчина</option>
                  <option value="female">Женщина</option>
                </select>
              </label>
              <label className="users__actions-label">
                Выберите страну пользователя:
                <select
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">Любая страна</option>

                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </label>
              <label className="users__actions-label">
                Выберите возраст:
                <select
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">Любой возраст</option>

                  {ages.map((age) => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>
              </label>
              <button
                onClick={() => {
                  setSearch("");
                  setGender("all");
                  setCountry("all");
                  setPage(1);
                }}
              >
                Сбросить
              </button>
            </fieldset>
          </div>
          <div className="users__wrapper">
            <h2 className="users__title">
              <span className="users__title--accent">
                ({filtredUsers.length})
              </span>
              Список пользователей:
            </h2>

            <ul className="users__list">
              {currentUsers.map((user) => (
                <li
                  className="users__item"
                  key={user.dob.value}
                  onClick={() => setSelectedUser(user)}
                >
                  <img
                    className="users__item-img"
                    src={user.picture.large}
                    alt={`${user.name.first} ${user.name.last}`}
                  />
                  <h3>
                    {user.name.first} {user.name.last}
                  </h3>
                  <p>Возраст: {user.dob.age}</p>
                  <p>Страна проживания: {user.location.country}</p>
                  <p>Почта: {user.email}</p>
                  <p>Номер телефона: {user.phone}</p>
                </li>
              ))}
            </ul>

            {filtredUsers.length === 0 && <p>Пользователи не найдены</p>}

            <div className="users__pagination">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Назад
              </button>

              <span>
                {page} / {totalPages || 1}
              </span>

              <button
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage(page + 1)}
              >
                Вперед
              </button>
            </div>
          </div>
        </div>
      </section>

      {selectedUser && (
        <div className="modal">
          <div className="modal__content">
            <button
              className="modal__content-close"
              onClick={() => setSelectedUser(null)}
            >
              Закрыть
            </button>
            <img
              className="users__item-img"
              src={selectedUser.picture.large}
              alt={`${selectedUser.name.first} ${selectedUser.name.last}`}
            />
            <h3>
              {selectedUser.name.first} {selectedUser.name.last}
            </h3>
            <p>Возраст: {selectedUser.dob.age}</p>
            <p>Страна проживания: {selectedUser.location.country}</p>
            <p>Почта: {selectedUser.email}</p>
            <p>Номер телефона: {selectedUser.phone}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
