
def getTextLinesFromFile(fileName):
  temp = []
  lines = []
  with open(fileName, 'r') as fp:
    temp = fp.readlines()
  for line in temp:
    lines.append(line.replace("\n",""))
  return lines
#read the text file
fileName = "Test0.txt"
lines = getTextLinesFromFile(fileName)
print(lines)
for line in lines:
  print(line)
#imports of csv and json
import csv
import json
#getting dictionary from csv
def getDictionaryFromCSV(fileName):
  dictionary = {}
  with open(fileName, 'r') as fp:
    csvFile = csv.DictReader(fp)
    for line in csvFile:
      dictionary[line['Name']] = line
  return dictionary
#getting dictionary from JSON
def getDictionaryFromJSON(fileName):
  dictionary = {}
  with open(fileName, 'r') as fp:
    dictionary = json.load(fp)
  return dictionary
#reading dictionary from file
def getDictionaryFromFile(fileName):
  if fileName.endswith(".csv"):
    return getDictionaryFromCSV(fileName)
  if fileName.endswith(".json"):
    return getDictionaryFromJSON(fileName)
  return {}
#reading  the CSV file
fileName = r"D:\cohort tasks\task-01\SAM-Mentees.csv"
dictionary = getDictionaryFromFile(fileName)
#print(dictionary)
for item in dictionary:
  print(item, dictionary[item])
#TODO: This should be changed later on
fileName = "family.json"
dictionary = getDictionaryFromFile(fileName)
print(dictionary)
#printing a dictionary
for key in dictionary:
  print(key, dictionary[key])