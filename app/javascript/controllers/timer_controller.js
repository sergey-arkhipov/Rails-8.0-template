import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="timer"
export default class extends Controller {
  static targets = ["days", "hours", "min", "sec", "title"]
  refreshInterval = 1000

  connect() {
    this.setTargetDate()
    this.setRemainingTime()
    this.startRefreshing()
  }

  disconnect() {
    this.stopRefreshing()
  }

  setTargetDate() {
    const now = new Date()
    const currentYear = now.getFullYear()
    const julyFirst = new Date(currentYear, 6, 1) // 1 июля

    if (now >= julyFirst) {
      this.startTimerDate = new Date(currentYear + 1, 0, 1)
      this.isNextYear = true // Флаг для заголовка
    } else {
      this.startTimerDate = new Date(currentYear, 0, 1)
      this.isNextYear = false
    }
  }

  setRemainingTime() {
    // Обновляем текст заголовка
    this.updateTitle()

    const diffTime = Math.abs(new Date() - this.startTimerDate)

    let days = diffTime / (24 * 60 * 60 * 1000)
    let hours = (days % 1) * 24
    let minutes = (hours % 1) * 60
    let secs = (minutes % 1) * 60

    days = Math.floor(days)
    hours = Math.floor(hours)
    minutes = Math.floor(minutes)
    secs = Math.floor(secs)

    this.daysTarget.textContent = days.toString().padStart(2, "0")
    this.hoursTarget.textContent = hours.toString().padStart(2, "0")
    this.minTarget.textContent = minutes.toString().padStart(2, "0")
    this.secTarget.textContent = secs.toString().padStart(2, "0")
  }

  updateTitle() {
    if (!this.hasTitleTarget) return

    const year = this.startTimerDate.getFullYear()

    if (this.isNextYear) {
      // Если после 1 июля — считаем до следующего года
      this.titleTarget.textContent = `До Нового ${year} года осталось:`
    } else {
      // Если до 1 июля — показываем сколько прошло с начала текущего
      this.titleTarget.textContent = `С начала ${year} года прошло:`
    }
  }

  startRefreshing() {
    this.refreshTimer = setInterval(() => {
      this.setTargetDate()
      this.setRemainingTime()
    }, this.refreshInterval)
  }

  stopRefreshing() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer)
    }
  }
}
