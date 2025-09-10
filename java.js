

        class Subject {
            constructor() {
                this.observers = [];
            }

            subscribe(observer) {
                this.observers.push(observer);
            }

            unsubscribe(observer) {
                this.observers = this.observers.filter(obs => obs !== observer);
            }

            notify(message) {
                this.observers.forEach(obs => obs.update(message));
            }
        }

        class Observer {
            constructor(name) {
                this.name = name;
            }

            update(message) {
                const output = document.getElementById('output');
                output.innerHTML += `${this.name} received: ${message}<br>`;
            }
        }

        const subject = new Subject();

        // Initialize example from your code
        const obs1 = new Observer("Student A");
        const obs2 = new Observer("Student B");
        subject.subscribe(obs1);
        subject.subscribe(obs2);
        subject.notify("New lesson updated!");

        function subscribeObserver() {
            const nameInput = document.getElementById('observerName');
            const name = nameInput.value.trim();
            if (name) {
                const observer = new Observer(name);
                subject.subscribe(observer);
                nameInput.value = '';
            }
        }

        function sendNotification() {
            const messageInput = document.getElementById('message');
            const message = messageInput.value.trim();
            if (message) {
                subject.notify(message);
                messageInput.value = '';
            }
        }
 