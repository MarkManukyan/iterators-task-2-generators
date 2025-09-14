import Team from './Team';
import Character from './Character';

const team = new Team();
team.add(new Character());
team.add(new Character());
team.add(new Character());

console.log('Итерация по команде (генератор):');
for (const char of team) {
    console.log(char);
}

console.log('Всего персонажей в команде:', team.members.size);