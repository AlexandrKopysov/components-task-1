import { useState } from "react"
import "./app.css"

export const App = () => {
	const [list, setList] = useState([])
	const [isValid, setIsValid] = useState(true)
	const [value, setNewValue] = useState('')

	const addNew = () => {
		const newValue = prompt('Введите значение')
		if (newValue.length > 3) {
			setNewValue(newValue)
			setIsValid(true)
		} else {
			setIsValid(false)
		}
	}

	const addInList = () => {
		setList([...list, value])
		setNewValue('')
	}

	return <div class="app">
		<h1 class="page-heading">Ввод значения</h1>
		<p class="no-margin-text">
			Текущее значение <code>value</code>: "<output class="current-value">{value}</output>"
		</p>
		{!isValid && <div class="error">Введенное значение должно содержать минимум 3 символа</div>}
		<div class="buttons-container">
			<button class="button" onClick={addNew}>Ввести новое</button>
			<button class="button" disabled={!value} onClick={addInList}>Добавить в список</button>
		</div>
		<div class="list-container">
			<h2 class="list-heading">Список:</h2>
			{
				list.length
					? list.map((item, index) => (
						<li key={index}>{item}</li>
					))
					: <p class="no-margin-text">Нет добавленных элементов</p>
			}
		</div>
	</div>
}
